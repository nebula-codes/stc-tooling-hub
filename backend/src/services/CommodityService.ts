import { uexApiClient } from '../clients/uex/index.js';
import { cacheService } from './CacheService.js';
import { CACHE_KEYS, CACHE_TTL } from '../config/constants.js';
import type { UexCommodity, UexCommodityPrice } from '../types/index.js';

export class CommodityService {
  async getAll(): Promise<UexCommodity[]> {
    return cacheService.getOrFetch(
      CACHE_KEYS.COMMODITIES,
      () => uexApiClient.get<UexCommodity[]>('/commodities'),
      CACHE_TTL.DEFAULT
    );
  }

  async getById(id: string): Promise<UexCommodity | null> {
    const commodities = await this.getAll();
    return commodities.find((c) => c.id.toString() === id) ?? null;
  }

  async getByCode(code: string): Promise<UexCommodity | null> {
    const commodities = await this.getAll();
    return commodities.find((c) => c.code.toLowerCase() === code.toLowerCase()) ?? null;
  }

  async getPrices(commodityId?: string): Promise<UexCommodityPrice[]> {
    const cacheKey = commodityId
      ? CACHE_KEYS.COMMODITY_PRICES_BY_ID(commodityId)
      : CACHE_KEYS.COMMODITY_PRICES;

    return cacheService.getOrFetch(
      cacheKey,
      async () => {
        if (commodityId) {
          return uexApiClient.get<UexCommodityPrice[]>(
            `/commodities_prices/id_commodity/${commodityId}`
          );
        }
        return uexApiClient.get<UexCommodityPrice[]>('/commodities_prices');
      },
      CACHE_TTL.PRICES
    );
  }

  async getPricesByTerminal(terminalId: string): Promise<UexCommodityPrice[]> {
    const cacheKey = `commodities:prices:terminal:${terminalId}`;

    return cacheService.getOrFetch(
      cacheKey,
      () =>
        uexApiClient.get<UexCommodityPrice[]>(
          `/commodities_prices/id_terminal/${terminalId}`
        ),
      CACHE_TTL.PRICES
    );
  }

  async search(query: string): Promise<UexCommodity[]> {
    const commodities = await this.getAll();
    const lowerQuery = query.toLowerCase();

    return commodities.filter(
      (c) =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.code.toLowerCase().includes(lowerQuery)
    );
  }

  async getAvailable(): Promise<UexCommodity[]> {
    const commodities = await this.getAll();
    return commodities.filter((c) => c.is_available === 1);
  }
}

export const commodityService = new CommodityService();
