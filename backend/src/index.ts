import { createApp } from './app.js';
import { config, validateConfig } from './config/index.js';
import { logger } from './config/logger.js';
import { webhookScheduler } from './services/WebhookScheduler.js';

async function main(): Promise<void> {
  validateConfig();

  const app = createApp();

  app.listen(config.port, config.host, () => {
    logger.info(`Server started`, {
      host: config.host,
      port: config.port,
      env: config.nodeEnv,
      url: `http://localhost:${config.port}`,
    });

    // Start the webhook scheduler
    webhookScheduler.start();
  });
}

main().catch((error) => {
  logger.error('Failed to start server', { error: error.message });
  process.exit(1);
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception', { error: error.message, stack: error.stack });
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled rejection', { reason });
  process.exit(1);
});
