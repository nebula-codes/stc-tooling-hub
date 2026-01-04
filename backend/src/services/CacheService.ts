import NodeCache from 'node-cache';
import { config } from '../config/index.js';
import { logger } from '../config/logger.js';
import { CACHE_TTL } from '../config/constants.js';

export class CacheService {
  private cache: NodeCache;

  constructor() {
    this.cache = new NodeCache({
      stdTTL: config.cache.defaultTtl,
      checkperiod: 60,
      useClones: true,
    });

    this.cache.on('expired', (key) => {
      logger.debug('Cache entry expired', { key });
    });
  }

  get<T>(key: string): T | undefined {
    const value = this.cache.get<T>(key);
    if (value !== undefined) {
      logger.debug('Cache hit', { key });
    }
    return value;
  }

  set<T>(key: string, value: T, ttl?: number): boolean {
    const success = this.cache.set(key, value, ttl ?? config.cache.defaultTtl);
    if (success) {
      logger.debug('Cache set', { key, ttl: ttl ?? config.cache.defaultTtl });
    }
    return success;
  }

  async getOrFetch<T>(
    key: string,
    fetchFn: () => Promise<T>,
    ttl?: number
  ): Promise<T> {
    const cached = this.get<T>(key);
    if (cached !== undefined) {
      return cached;
    }

    logger.debug('Cache miss, fetching', { key });
    const data = await fetchFn();
    this.set(key, data, ttl);
    return data;
  }

  delete(key: string): number {
    return this.cache.del(key);
  }

  deletePattern(pattern: string): number {
    const keys = this.cache.keys().filter((k) => k.includes(pattern));
    return this.cache.del(keys);
  }

  clear(): void {
    this.cache.flushAll();
    logger.info('Cache cleared');
  }

  getStats(): {
    keys: number;
    hits: number;
    misses: number;
    hitRate: number;
  } {
    const stats = this.cache.getStats();
    const total = stats.hits + stats.misses;
    return {
      keys: this.cache.keys().length,
      hits: stats.hits,
      misses: stats.misses,
      hitRate: total > 0 ? stats.hits / total : 0,
    };
  }
}

export const cacheService = new CacheService();

// Pre-configured cache helper functions
export const CacheHelpers = {
  commodities: {
    getAll: () => cacheService.getOrFetch.bind(cacheService),
    ttl: CACHE_TTL.DEFAULT,
  },
  prices: {
    ttl: CACHE_TTL.PRICES,
  },
  locations: {
    ttl: CACHE_TTL.STATIC,
  },
  vehicles: {
    ttl: CACHE_TTL.VEHICLES,
  },
  mining: {
    ttl: CACHE_TTL.MINING,
  },
};
