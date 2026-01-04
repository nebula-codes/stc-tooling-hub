import axios, { AxiosInstance, AxiosError } from 'axios';
import { config } from '../../config/index.js';
import { logger } from '../../config/logger.js';
import { ApiError } from '../../utils/ApiError.js';
import { uexRateLimiter } from './UexRateLimiter.js';

interface UexApiResponse<T> {
  status: string;
  http_code: number;
  data: T;
  message?: string;
}

export class UexApiClient {
  private readonly client: AxiosInstance;

  constructor() {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Use bearer token for general API calls if available
    if (config.uex.bearerToken) {
      headers['Authorization'] = `Bearer ${config.uex.bearerToken}`;
    }

    this.client = axios.create({
      baseURL: config.uex.baseUrl,
      headers,
      timeout: 30000,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => this.handleError(error)
    );
  }

  private handleError(error: AxiosError): never {
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data as { message?: string } | undefined;

      if (status === 429) {
        logger.warn('UEX API rate limit exceeded');
        throw ApiError.uexApiError('Rate limit exceeded. Please try again later.');
      }

      if (status === 401) {
        logger.error('UEX API authentication failed');
        throw ApiError.uexApiError('API authentication failed. Check your API key.');
      }

      if (status === 404) {
        throw ApiError.notFound('Resource not found in UEX API');
      }

      throw ApiError.uexApiError(
        data?.message || `UEX API error: ${status}`,
        { status, data }
      );
    }

    if (error.code === 'ECONNABORTED') {
      throw ApiError.uexApiError('Request timeout - UEX API did not respond');
    }

    throw ApiError.uexApiError('Failed to connect to UEX API');
  }

  async get<T>(endpoint: string, params?: Record<string, unknown>): Promise<T> {
    return uexRateLimiter.schedule(async () => {
      const startTime = Date.now();

      try {
        logger.debug('UEX API request', { endpoint, params });

        const response = await this.client.get<UexApiResponse<T>>(endpoint, { params });

        const duration = Date.now() - startTime;
        logger.info('UEX API response', { endpoint, duration: `${duration}ms`, status: response.data.status });

        if (response.data.status === 'error') {
          throw ApiError.uexApiError(
            response.data.message || 'UEX API returned an error',
            { httpCode: response.data.http_code }
          );
        }

        return response.data.data;
      } catch (error) {
        const duration = Date.now() - startTime;
        logger.error('UEX API request failed', { endpoint, duration: `${duration}ms`, error });
        throw error;
      }
    });
  }

  async getStatus(): Promise<{ connected: boolean; reservoir: number | null }> {
    try {
      const reservoir = await uexRateLimiter.getReservoir();
      return { connected: true, reservoir };
    } catch {
      return { connected: false, reservoir: null };
    }
  }
}

export const uexApiClient = new UexApiClient();
