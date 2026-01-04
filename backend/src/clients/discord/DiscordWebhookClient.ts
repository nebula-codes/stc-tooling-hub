import axios, { AxiosInstance } from 'axios';
import { logger } from '../../config/logger.js';
import { ApiError, ErrorCode } from '../../utils/ApiError.js';

export interface DiscordEmbed {
  title?: string;
  description?: string;
  url?: string;
  color?: number;
  fields?: Array<{
    name: string;
    value: string;
    inline?: boolean;
  }>;
  thumbnail?: { url: string };
  image?: { url: string };
  footer?: {
    text: string;
    icon_url?: string;
  };
  timestamp?: string;
  author?: {
    name: string;
    url?: string;
    icon_url?: string;
  };
}

export interface DiscordMessage {
  content?: string;
  username?: string;
  avatar_url?: string;
  embeds?: DiscordEmbed[];
}

export interface SendResult {
  success: boolean;
  message: string;
  statusCode?: number;
}

export class DiscordWebhookClient {
  private readonly client: AxiosInstance;
  private readonly maxRetries = 3;
  private readonly retryDelayMs = 1000;

  constructor() {
    this.client = axios.create({
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async send(
    webhookUrl: string,
    message: DiscordMessage,
    options: { sync?: boolean } = {}
  ): Promise<SendResult> {
    if (!options.sync) {
      // Fire and forget with retry logic
      this.sendWithRetry(webhookUrl, message).catch((error) => {
        logger.error('Discord webhook failed after retries', {
          error: error.message,
        });
      });
      return { success: true, message: 'Webhook queued for delivery' };
    }

    return this.sendWithRetry(webhookUrl, message);
  }

  private async sendWithRetry(
    webhookUrl: string,
    message: DiscordMessage,
    attempt = 1
  ): Promise<SendResult> {
    try {
      const response = await this.client.post(webhookUrl, message);

      logger.info('Discord webhook sent successfully', {
        statusCode: response.status,
      });

      return {
        success: true,
        message: 'Webhook delivered successfully',
        statusCode: response.status,
      };
    } catch (error) {
      const axiosError = error as { response?: { status: number; data?: unknown }; message?: string };

      if (attempt < this.maxRetries) {
        const delay = this.retryDelayMs * Math.pow(2, attempt - 1);
        logger.warn(`Discord webhook failed, retrying in ${delay}ms`, {
          attempt,
          maxRetries: this.maxRetries,
        });

        await this.sleep(delay);
        return this.sendWithRetry(webhookUrl, message, attempt + 1);
      }

      const statusCode = axiosError.response?.status;
      const errorMessage = statusCode
        ? `Discord webhook failed with status ${statusCode}`
        : 'Discord webhook failed to connect';

      logger.error('Discord webhook failed after all retries', {
        statusCode,
        error: axiosError.message,
      });

      return {
        success: false,
        message: errorMessage,
        statusCode,
      };
    }
  }

  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  validateWebhookUrl(url: string): boolean {
    try {
      const parsed = new URL(url);
      return (
        parsed.hostname === 'discord.com' &&
        parsed.pathname.startsWith('/api/webhooks/')
      );
    } catch {
      return false;
    }
  }
}

export const discordWebhookClient = new DiscordWebhookClient();
