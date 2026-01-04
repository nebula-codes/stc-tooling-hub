import type { DiscordEmbed, DiscordMessage } from './DiscordWebhookClient.js';
import type { UexCommodity, UexCommodityPrice, UexTerminal } from '../../types/index.js';

const STC_COLOR = 0x00a3e0; // Primary cyan color
const SUCCESS_COLOR = 0x22c55e;
const WARNING_COLOR = 0xf59e0b;

export class MessageFormatter {
  static formatCommodityPrices(
    commodity: UexCommodity,
    prices: UexCommodityPrice[],
    limit = 10
  ): DiscordMessage {
    const topPrices = prices.slice(0, limit);

    const fields = topPrices.map((p) => ({
      name: p.terminal_name,
      value: `**Buy:** ${p.price_buy.toLocaleString()} aUEC\n**Sell:** ${p.price_sell.toLocaleString()} aUEC\n📍 ${p.location_name}`,
      inline: true,
    }));

    const embed: DiscordEmbed = {
      title: `${commodity.name} Prices`,
      description: `Current market prices for **${commodity.name}** (${commodity.code})`,
      color: STC_COLOR,
      fields,
      footer: {
        text: 'Data from UEX Corp | STC Operations Hub',
      },
      timestamp: new Date().toISOString(),
    };

    return {
      username: 'STC Operations Hub',
      embeds: [embed],
    };
  }

  static formatCommodityList(commodities: UexCommodity[], limit = 25): DiscordMessage {
    const topCommodities = commodities.slice(0, limit);

    const description = topCommodities
      .map((c) => `**${c.name}** (${c.code}) - Buy: ${c.price_buy.toLocaleString()} / Sell: ${c.price_sell.toLocaleString()} aUEC`)
      .join('\n');

    const embed: DiscordEmbed = {
      title: 'Commodity List',
      description: description || 'No commodities found',
      color: STC_COLOR,
      footer: {
        text: `Showing ${topCommodities.length} commodities | STC Operations Hub`,
      },
      timestamp: new Date().toISOString(),
    };

    return {
      username: 'STC Operations Hub',
      embeds: [embed],
    };
  }

  static formatTerminalInfo(terminal: UexTerminal): DiscordMessage {
    const fields = [
      { name: 'Type', value: terminal.type, inline: true },
      { name: 'Code', value: terminal.code, inline: true },
      { name: 'System', value: terminal.star_system_name, inline: true },
    ];

    if (terminal.planet_name) {
      fields.push({ name: 'Planet', value: terminal.planet_name, inline: true });
    }
    if (terminal.moon_name) {
      fields.push({ name: 'Moon', value: terminal.moon_name, inline: true });
    }
    if (terminal.space_station_name) {
      fields.push({ name: 'Station', value: terminal.space_station_name, inline: true });
    }
    if (terminal.city_name) {
      fields.push({ name: 'City', value: terminal.city_name, inline: true });
    }

    const embed: DiscordEmbed = {
      title: terminal.name,
      color: STC_COLOR,
      fields,
      footer: {
        text: 'STC Operations Hub',
      },
      timestamp: new Date().toISOString(),
    };

    return {
      username: 'STC Operations Hub',
      embeds: [embed],
    };
  }

  static formatCustomMessage(
    title: string,
    description: string,
    color: 'primary' | 'success' | 'warning' = 'primary'
  ): DiscordMessage {
    const colorMap = {
      primary: STC_COLOR,
      success: SUCCESS_COLOR,
      warning: WARNING_COLOR,
    };

    const embed: DiscordEmbed = {
      title,
      description,
      color: colorMap[color],
      footer: {
        text: 'STC Operations Hub',
      },
      timestamp: new Date().toISOString(),
    };

    return {
      username: 'STC Operations Hub',
      embeds: [embed],
    };
  }

  static formatTestMessage(): DiscordMessage {
    const embed: DiscordEmbed = {
      title: 'Webhook Test Successful',
      description: 'Your Discord webhook is configured correctly and ready to receive messages from STC Operations Hub.',
      color: SUCCESS_COLOR,
      fields: [
        {
          name: 'Status',
          value: '✅ Connection verified',
          inline: true,
        },
        {
          name: 'Source',
          value: 'STC Operations Hub',
          inline: true,
        },
      ],
      footer: {
        text: 'Test message from STC Operations Hub',
      },
      timestamp: new Date().toISOString(),
    };

    return {
      username: 'STC Operations Hub',
      embeds: [embed],
    };
  }
}

export const messageFormatter = new MessageFormatter();
