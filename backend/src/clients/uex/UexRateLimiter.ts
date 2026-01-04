import Bottleneck from 'bottleneck';
import { logger } from '../../config/logger.js';
import { UEX_RATE_LIMIT } from '../../config/constants.js';

export class UexRateLimiter {
  private limiter: Bottleneck;

  constructor() {
    this.limiter = new Bottleneck({
      reservoir: UEX_RATE_LIMIT.MAX_REQUESTS,
      reservoirRefreshAmount: UEX_RATE_LIMIT.MAX_REQUESTS,
      reservoirRefreshInterval: UEX_RATE_LIMIT.PER_MINUTES * 60 * 1000,
      maxConcurrent: 1,
      minTime: UEX_RATE_LIMIT.MIN_TIME_MS,
    });

    this.limiter.on('depleted', () => {
      logger.warn('UEX API rate limit reached, requests will be queued');
    });

    this.limiter.on('error', (error) => {
      logger.error('Rate limiter error', { error: error.message });
    });
  }

  async schedule<T>(fn: () => Promise<T>): Promise<T> {
    return this.limiter.schedule(fn);
  }

  getQueueLength(): number {
    return this.limiter.queued();
  }

  getReservoir(): Promise<number | null> {
    return this.limiter.currentReservoir();
  }
}

export const uexRateLimiter = new UexRateLimiter();
