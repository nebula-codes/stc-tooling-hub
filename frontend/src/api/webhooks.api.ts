import { fetchApi, postApi, putApi, deleteApi } from './client';
import type { WebhookConfiguration, CreateWebhookInput, UpdateWebhookInput } from '../types';

export const webhooksApi = {
  getAll: (): Promise<WebhookConfiguration[]> => fetchApi('/webhooks'),

  getById: (id: string): Promise<WebhookConfiguration> => fetchApi(`/webhooks/${id}`),

  create: (data: CreateWebhookInput): Promise<WebhookConfiguration> =>
    postApi('/webhooks', data),

  update: (id: string, data: UpdateWebhookInput): Promise<WebhookConfiguration> =>
    putApi(`/webhooks/${id}`, data),

  delete: (id: string): Promise<void> => deleteApi(`/webhooks/${id}`),

  test: (id: string): Promise<{ success: boolean; message: string }> =>
    postApi(`/webhooks/${id}/test`),

  execute: (id: string): Promise<{ success: boolean; message: string; data?: unknown }> =>
    postApi(`/webhooks/${id}/execute`),
};
