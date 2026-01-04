import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Helper to read Docker secrets
function readSecret(secretName: string, fallbackEnv: string): string {
  const secretPath = `/run/secrets/${secretName}`;
  try {
    if (fs.existsSync(secretPath)) {
      return fs.readFileSync(secretPath, 'utf8').trim();
    }
  } catch {
    // Secret file doesn't exist or can't be read
  }
  return process.env[fallbackEnv] || '';
}

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3001', 10),
  host: process.env.HOST || '0.0.0.0',

  uex: {
    baseUrl: process.env.UEX_API_BASE_URL || 'https://api.uexcorp.uk/2.0/',
    bearerToken: readSecret('uex_bearer_token', 'UEX_BEARER_TOKEN'),
    secretKey: readSecret('uex_secret_key', 'UEX_SECRET_KEY'),
  },

  database: {
    url: process.env.DATABASE_URL || 'file:./data/stc-hub.db',
  },

  cache: {
    defaultTtl: parseInt(process.env.CACHE_DEFAULT_TTL || '300', 10),
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  },

  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
} as const;

export function validateConfig(): void {
  if (!config.uex.bearerToken && !config.uex.secretKey) {
    console.warn('WARNING: Neither UEX_BEARER_TOKEN nor UEX_SECRET_KEY is set. Authenticated API calls will fail.');
  }
}
