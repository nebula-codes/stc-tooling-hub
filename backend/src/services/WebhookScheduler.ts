import { logger } from '../config/logger.js';
import { webhookService } from './WebhookService.js';

class WebhookScheduler {
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning = false;
  private checkIntervalMs = 10000; // Check every 10 seconds

  start(): void {
    if (this.intervalId) {
      logger.warn('Webhook scheduler already running');
      return;
    }

    logger.info('Starting webhook scheduler', { checkIntervalMs: this.checkIntervalMs });

    this.intervalId = setInterval(() => {
      this.runDueWebhooks();
    }, this.checkIntervalMs);

    // Run immediately on start
    this.runDueWebhooks();
  }

  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
      logger.info('Webhook scheduler stopped');
    }
  }

  private async runDueWebhooks(): Promise<void> {
    if (this.isRunning) {
      return; // Prevent overlapping runs
    }

    this.isRunning = true;

    try {
      const dueWebhookIds = await webhookService.getDueWebhooks();

      if (dueWebhookIds.length > 0) {
        logger.info('Running scheduled webhooks', { count: dueWebhookIds.length });

        for (const id of dueWebhookIds) {
          try {
            const result = await webhookService.execute(id);
            logger.info('Scheduled webhook executed', {
              webhookId: id,
              success: result.success,
              message: result.message,
            });
          } catch (error) {
            logger.error('Scheduled webhook execution failed', {
              webhookId: id,
              error: error instanceof Error ? error.message : 'Unknown error',
            });
          }
        }
      }
    } catch (error) {
      logger.error('Error checking for due webhooks', {
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      this.isRunning = false;
    }
  }

  getStatus(): { running: boolean; checkIntervalMs: number } {
    return {
      running: this.intervalId !== null,
      checkIntervalMs: this.checkIntervalMs,
    };
  }
}

export const webhookScheduler = new WebhookScheduler();
