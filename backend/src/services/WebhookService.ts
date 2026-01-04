import { PrismaClient } from '@prisma/client';
import axios from 'axios';
import crypto from 'crypto';
import { discordWebhookClient } from '../clients/discord/index.js';
import { config } from '../config/index.js';
import { logger } from '../config/logger.js';
import { ApiError } from '../utils/ApiError.js';
import { notificationService, UexNotification } from './NotificationService.js';

const prisma = new PrismaClient();

export interface CreateWebhookInput {
  name: string;
  webhookUrl: string;
  uexEndpoint: string;
  requiresBearerToken?: boolean;
  requiresSecretKey?: boolean;
  intervalSeconds?: number | null;
  enabled?: boolean;
  formatType?: 'embed' | 'plain';
}

export interface UpdateWebhookInput {
  name?: string;
  webhookUrl?: string;
  uexEndpoint?: string;
  requiresBearerToken?: boolean;
  requiresSecretKey?: boolean;
  intervalSeconds?: number | null;
  enabled?: boolean;
  formatType?: 'embed' | 'plain';
}

export interface WebhookResponse {
  id: string;
  name: string;
  enabled: boolean;
  uexEndpoint: string;
  requiresBearerToken: boolean;
  requiresSecretKey: boolean;
  intervalSeconds: number | null;
  lastRunAt: Date | null;
  formatType: string;
  createdAt: Date;
  updatedAt: Date;
}

export class WebhookService {
  async getAll(): Promise<WebhookResponse[]> {
    const webhooks = await prisma.webhookConfiguration.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return webhooks.map(this.toResponse);
  }

  async getById(id: string): Promise<WebhookResponse | null> {
    const webhook = await prisma.webhookConfiguration.findUnique({
      where: { id },
    });

    return webhook ? this.toResponse(webhook) : null;
  }

  async create(input: CreateWebhookInput): Promise<WebhookResponse> {
    if (!discordWebhookClient.validateWebhookUrl(input.webhookUrl)) {
      throw ApiError.badRequest('Invalid Discord webhook URL');
    }

    const webhook = await prisma.webhookConfiguration.create({
      data: {
        name: input.name,
        webhookUrl: input.webhookUrl,
        uexEndpoint: input.uexEndpoint,
        requiresBearerToken: input.requiresBearerToken ?? false,
        requiresSecretKey: input.requiresSecretKey ?? false,
        intervalSeconds: input.intervalSeconds ?? null,
        enabled: input.enabled ?? true,
        formatType: input.formatType ?? 'embed',
      },
    });

    logger.info('Webhook created', { id: webhook.id, name: webhook.name });
    return this.toResponse(webhook);
  }

  async update(id: string, input: UpdateWebhookInput): Promise<WebhookResponse> {
    const existing = await prisma.webhookConfiguration.findUnique({
      where: { id },
    });

    if (!existing) {
      throw ApiError.notFound(`Webhook with ID ${id} not found`);
    }

    if (input.webhookUrl && !discordWebhookClient.validateWebhookUrl(input.webhookUrl)) {
      throw ApiError.badRequest('Invalid Discord webhook URL');
    }

    const webhook = await prisma.webhookConfiguration.update({
      where: { id },
      data: {
        name: input.name,
        webhookUrl: input.webhookUrl,
        uexEndpoint: input.uexEndpoint,
        requiresBearerToken: input.requiresBearerToken,
        requiresSecretKey: input.requiresSecretKey,
        intervalSeconds: input.intervalSeconds,
        enabled: input.enabled,
        formatType: input.formatType,
      },
    });

    logger.info('Webhook updated', { id: webhook.id, name: webhook.name });
    return this.toResponse(webhook);
  }

  async delete(id: string): Promise<void> {
    const existing = await prisma.webhookConfiguration.findUnique({
      where: { id },
    });

    if (!existing) {
      throw ApiError.notFound(`Webhook with ID ${id} not found`);
    }

    await prisma.webhookConfiguration.delete({
      where: { id },
    });

    logger.info('Webhook deleted', { id });
  }

  async execute(id: string): Promise<{ success: boolean; message: string; data?: unknown }> {
    const webhook = await prisma.webhookConfiguration.findUnique({
      where: { id },
    });

    if (!webhook) {
      throw ApiError.notFound(`Webhook with ID ${id} not found`);
    }

    if (!webhook.enabled) {
      return { success: false, message: 'Webhook is disabled' };
    }

    try {
      // Step 1: Fetch data from UEX API
      const baseUrl = config.uex.baseUrl.replace(/\/$/, ''); // Remove trailing slash
      let endpoint = webhook.uexEndpoint.startsWith('/') ? webhook.uexEndpoint : `/${webhook.uexEndpoint}`;
      // UEX API expects trailing slash on endpoints
      if (!endpoint.endsWith('/')) {
        endpoint += '/';
      }
      const fullUrl = `${baseUrl}${endpoint}`;

      logger.info('Fetching from UEX API', {
        url: fullUrl,
        requiresBearerToken: webhook.requiresBearerToken,
        requiresSecretKey: webhook.requiresSecretKey,
        hasBearerToken: !!config.uex.bearerToken,
        hasSecretKey: !!config.uex.secretKey,
      });

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (webhook.requiresBearerToken) {
        if (!config.uex.bearerToken) {
          return { success: false, message: 'UEX_BEARER_TOKEN not configured in backend .env' };
        }
        headers['Authorization'] = `Bearer ${config.uex.bearerToken}`;
      }

      if (webhook.requiresSecretKey) {
        if (!config.uex.secretKey) {
          return { success: false, message: 'UEX_SECRET_KEY not configured in backend .env' };
        }
        headers['secret-key'] = config.uex.secretKey;
      }

      const uexResponse = await axios.get(fullUrl, {
        headers,
        timeout: 30000,
      });

      const uexData = uexResponse.data;

      logger.info('UEX API response received', {
        endpoint: webhook.uexEndpoint,
        status: uexData.status,
        dataLength: Array.isArray(uexData.data) ? uexData.data.length : 'object'
      });

      // Check for duplicate data on notification endpoints
      const isNotificationEndpoint = webhook.uexEndpoint.includes('notification');
      if (isNotificationEndpoint && Array.isArray(uexData.data)) {
        // Store notifications to history
        await notificationService.storeNotifications(uexData.data as UexNotification[]);

        const dataHash = crypto
          .createHash('md5')
          .update(JSON.stringify(uexData.data))
          .digest('hex');

        if (webhook.lastDataHash === dataHash) {
          logger.info('Skipping webhook - data unchanged', {
            webhookId: id,
            endpoint: webhook.uexEndpoint,
          });

          // Still update lastRunAt so scheduler doesn't keep retrying
          await prisma.webhookConfiguration.update({
            where: { id },
            data: { lastRunAt: new Date() },
          });

          return {
            success: true,
            message: 'No new data - webhook skipped',
            data: uexData.data,
          };
        }

        // Store the new hash
        await prisma.webhookConfiguration.update({
          where: { id },
          data: { lastDataHash: dataHash },
        });
      }

      // Step 2: Format and send to Discord
      const discordMessage = this.formatForDiscord(webhook, uexData);
      const result = await discordWebhookClient.send(webhook.webhookUrl, discordMessage, { sync: true });

      // Update lastRunAt on successful execution
      if (result.success) {
        await prisma.webhookConfiguration.update({
          where: { id },
          data: { lastRunAt: new Date() },
        });
      }

      return {
        success: result.success,
        message: result.success ? 'Data fetched and sent to Discord' : result.message,
        data: uexData.data,
      };
    } catch (error) {
      const axiosError = error as { response?: { status: number; data?: unknown }; message?: string };

      logger.error('Webhook execution failed', {
        webhookId: id,
        error: axiosError.message,
        status: axiosError.response?.status,
        responseData: axiosError.response?.data,
      });

      // Try to extract error message from UEX response
      const uexData = axiosError.response?.data as { message?: string; status?: string } | undefined;
      const errorDetail = uexData?.message || uexData?.status || '';

      return {
        success: false,
        message: axiosError.response
          ? `UEX API error ${axiosError.response.status}: ${errorDetail}`.trim()
          : `Failed to fetch: ${axiosError.message}`,
      };
    }
  }

  async test(id: string): Promise<{ success: boolean; message: string }> {
    const webhook = await prisma.webhookConfiguration.findUnique({
      where: { id },
    });

    if (!webhook) {
      throw ApiError.notFound(`Webhook with ID ${id} not found`);
    }

    // Send a test message without fetching from UEX
    const authInfo = [];
    if (webhook.requiresBearerToken) authInfo.push('Bearer Token');
    if (webhook.requiresSecretKey) authInfo.push('Secret Key');
    const authDisplay = authInfo.length > 0 ? authInfo.join(' + ') : 'None';

    const testMessage = {
      username: 'STC Operations Hub',
      embeds: [{
        title: 'Webhook Test Successful',
        description: `Webhook **${webhook.name}** is configured correctly.\n\n**UEX Endpoint:** \`${webhook.uexEndpoint}\`\n**Authentication:** ${authDisplay}`,
        color: 0x22c55e,
        footer: { text: 'STC Operations Hub' },
        timestamp: new Date().toISOString(),
      }],
    };

    const result = await discordWebhookClient.send(webhook.webhookUrl, testMessage, { sync: true });
    return result;
  }

  private formatForDiscord(webhook: { name: string; uexEndpoint: string; formatType: string }, uexData: { data: unknown; status: string }) {
    const data = uexData.data;
    const isArray = Array.isArray(data);
    const count = isArray ? data.length : 1;

    if (webhook.formatType === 'plain') {
      return {
        username: 'STC Operations Hub',
        content: `**${webhook.name}**\nEndpoint: \`${webhook.uexEndpoint}\`\nResults: ${count} item(s)\n\`\`\`json\n${JSON.stringify(data, null, 2).slice(0, 1800)}\n\`\`\``,
      };
    }

    // Check for notifications format
    if (isArray && data.length > 0 && webhook.uexEndpoint.includes('notification')) {
      return this.formatNotifications(webhook.name, data as Array<{
        id: number;
        message: string;
        redir: string;
        code: string | null;
        date_added: number;
        date_read: number;
      }>);
    }

    // Embed format
    let description = `Fetched from \`${webhook.uexEndpoint}\`\n**${count}** result(s) returned`;

    // Try to create a summary for common data types
    if (isArray && data.length > 0) {
      const sample = data.slice(0, 5);
      const fields = sample.map((item: Record<string, unknown>, i: number) => {
        const name = (item.name as string) || (item.commodity_name as string) || (item.terminal_name as string) || `Item ${i + 1}`;
        let value = '';

        if (item.price_buy !== undefined || item.price_sell !== undefined) {
          value = `Buy: ${item.price_buy ?? 'N/A'} | Sell: ${item.price_sell ?? 'N/A'}`;
        } else if (item.code) {
          value = `Code: ${item.code}`;
        } else {
          value = JSON.stringify(item).slice(0, 100);
        }

        return { name: String(name).slice(0, 256), value: value.slice(0, 1024), inline: true };
      });

      return {
        username: 'STC Operations Hub',
        embeds: [{
          title: webhook.name,
          description,
          color: 0x00a3e0,
          fields: fields.slice(0, 25),
          footer: {
            text: count > 5 ? `Showing 5 of ${count} results | STC Operations Hub` : 'STC Operations Hub'
          },
          timestamp: new Date().toISOString(),
        }],
      };
    }

    return {
      username: 'STC Operations Hub',
      embeds: [{
        title: webhook.name,
        description,
        color: 0x00a3e0,
        footer: { text: 'STC Operations Hub' },
        timestamp: new Date().toISOString(),
      }],
    };
  }

  private formatNotifications(webhookName: string, notifications: Array<{
    id: number;
    message: string;
    redir: string;
    code: string | null;
    date_added: number;
    date_read: number;
  }>) {
    const unreadCount = notifications.filter(n => n.date_read === 0).length;
    const totalCount = notifications.length;

    // Group notifications and take up to 10
    const displayNotifications = notifications.slice(0, 10);

    const embeds = [];

    // Main embed with summary
    const mainEmbed: {
      title: string;
      description: string;
      color: number;
      fields: Array<{ name: string; value: string; inline: boolean }>;
      footer: { text: string };
      timestamp: string;
    } = {
      title: `📬 ${webhookName}`,
      description: unreadCount > 0
        ? `**${unreadCount}** unread notification${unreadCount !== 1 ? 's' : ''} out of **${totalCount}** total`
        : `**${totalCount}** notification${totalCount !== 1 ? 's' : ''} (all read)`,
      color: unreadCount > 0 ? 0xfbbf24 : 0x22c55e, // Yellow if unread, green if all read
      fields: [],
      footer: { text: totalCount > 10 ? `Showing 10 of ${totalCount} | STC Operations Hub` : 'STC Operations Hub' },
      timestamp: new Date().toISOString(),
    };

    // Add each notification as a field
    for (const notif of displayNotifications) {
      // Parse the message - format is usually "Username: message"
      const colonIndex = notif.message.indexOf(':');
      let sender = 'UEX';
      let messageText = notif.message;

      if (colonIndex > 0 && colonIndex < 30) {
        sender = notif.message.substring(0, colonIndex).trim();
        messageText = notif.message.substring(colonIndex + 1).trim();
      }

      const isUnread = notif.date_read === 0;
      const dateAdded = new Date(notif.date_added * 1000);
      const timeAgo = this.getTimeAgo(dateAdded);

      const statusIcon = isUnread ? '🔴' : '✅';
      const fieldName = `${statusIcon} ${sender}`;

      let fieldValue = messageText;
      if (notif.redir) {
        fieldValue += `\n[View on UEX](${notif.redir})`;
      }
      fieldValue += `\n*${timeAgo}*`;

      mainEmbed.fields.push({
        name: fieldName.slice(0, 256),
        value: fieldValue.slice(0, 1024),
        inline: false,
      });
    }

    embeds.push(mainEmbed);

    return {
      username: 'STC Operations Hub',
      embeds,
    };
  }

  private getTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }

  // Get webhooks that are due to run (for scheduler)
  async getDueWebhooks(): Promise<string[]> {
    const now = new Date();
    const webhooks = await prisma.webhookConfiguration.findMany({
      where: {
        enabled: true,
        intervalSeconds: { not: null },
      },
      select: {
        id: true,
        intervalSeconds: true,
        lastRunAt: true,
      },
    });

    const dueIds: string[] = [];
    for (const webhook of webhooks) {
      if (!webhook.intervalSeconds) continue;

      if (!webhook.lastRunAt) {
        // Never run before, it's due
        dueIds.push(webhook.id);
      } else {
        const nextRunAt = new Date(webhook.lastRunAt.getTime() + webhook.intervalSeconds * 1000);
        if (now >= nextRunAt) {
          dueIds.push(webhook.id);
        }
      }
    }

    return dueIds;
  }

  private toResponse(webhook: {
    id: string;
    name: string;
    enabled: boolean;
    uexEndpoint: string;
    requiresBearerToken: boolean;
    requiresSecretKey: boolean;
    intervalSeconds: number | null;
    lastRunAt: Date | null;
    formatType: string;
    createdAt: Date;
    updatedAt: Date;
  }): WebhookResponse {
    return {
      id: webhook.id,
      name: webhook.name,
      enabled: webhook.enabled,
      uexEndpoint: webhook.uexEndpoint,
      requiresBearerToken: webhook.requiresBearerToken,
      requiresSecretKey: webhook.requiresSecretKey,
      intervalSeconds: webhook.intervalSeconds,
      lastRunAt: webhook.lastRunAt,
      formatType: webhook.formatType,
      createdAt: webhook.createdAt,
      updatedAt: webhook.updatedAt,
    };
  }
}

export const webhookService = new WebhookService();
