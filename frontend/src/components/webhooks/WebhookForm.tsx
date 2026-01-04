import { useState } from 'react';
import { useCreateWebhook, useUpdateWebhook } from '../../hooks';
import { useAppStore } from '../../store';
import type { WebhookConfiguration } from '../../types';

interface WebhookFormProps {
  webhook?: WebhookConfiguration;
  onClose: () => void;
  onSuccess: () => void;
}

const COMMON_ENDPOINTS = [
  { value: '/commodities', label: 'All Commodities' },
  { value: '/commodities_prices', label: 'All Commodity Prices' },
  { value: '/terminals', label: 'All Terminals' },
  { value: '/vehicles', label: 'All Vehicles' },
  { value: '/star_systems', label: 'Star Systems' },
  { value: '/planets', label: 'Planets' },
  { value: '/moons', label: 'Moons' },
  { value: '/cities', label: 'Cities' },
  { value: '/space_stations', label: 'Space Stations' },
  { value: '/user_notifications', label: 'User Notifications' },
];

// Check if an endpoint is in the common endpoints list
const isCommonEndpoint = (endpoint: string) =>
  COMMON_ENDPOINTS.some(ep => ep.value === endpoint);

export function WebhookForm({ webhook, onClose, onSuccess }: WebhookFormProps) {
  // Determine if existing webhook uses a custom endpoint
  const existingIsCustom = webhook ? !isCommonEndpoint(webhook.uexEndpoint) : false;

  const [name, setName] = useState(webhook?.name ?? '');
  const [webhookUrl, setWebhookUrl] = useState('');
  const [uexEndpoint, setUexEndpoint] = useState(
    webhook && !existingIsCustom ? webhook.uexEndpoint : '/commodities'
  );
  const [customEndpoint, setCustomEndpoint] = useState(
    webhook && existingIsCustom ? webhook.uexEndpoint : ''
  );
  const [useCustomEndpoint, setUseCustomEndpoint] = useState(existingIsCustom);
  const [requiresBearerToken, setRequiresBearerToken] = useState(webhook?.requiresBearerToken ?? false);
  const [requiresSecretKey, setRequiresSecretKey] = useState(webhook?.requiresSecretKey ?? false);
  const [intervalSeconds, setIntervalSeconds] = useState<string>(
    webhook?.intervalSeconds ? String(webhook.intervalSeconds) : ''
  );
  const [enabled, setEnabled] = useState(webhook?.enabled ?? true);
  const [formatType, setFormatType] = useState<'embed' | 'plain'>(
    (webhook?.formatType as 'embed' | 'plain') ?? 'embed'
  );

  const { addToast } = useAppStore();
  const createWebhook = useCreateWebhook();
  const updateWebhook = useUpdateWebhook();

  const isEditing = !!webhook;
  const isLoading = createWebhook.isPending || updateWebhook.isPending;

  const finalEndpoint = useCustomEndpoint ? customEndpoint : uexEndpoint;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      addToast({ type: 'error', message: 'Name is required' });
      return;
    }

    if (!isEditing && !webhookUrl.trim()) {
      addToast({ type: 'error', message: 'Webhook URL is required' });
      return;
    }

    if (!isEditing && !webhookUrl.includes('discord.com/api/webhooks/')) {
      addToast({ type: 'error', message: 'Invalid Discord webhook URL' });
      return;
    }

    if (!finalEndpoint.trim()) {
      addToast({ type: 'error', message: 'UEX Endpoint is required' });
      return;
    }

    const parsedInterval = intervalSeconds ? parseInt(intervalSeconds, 10) : null;

    try {
      if (isEditing) {
        await updateWebhook.mutateAsync({
          id: webhook.id,
          data: {
            name,
            uexEndpoint: finalEndpoint,
            requiresBearerToken,
            requiresSecretKey,
            intervalSeconds: parsedInterval,
            enabled,
            formatType,
            ...(webhookUrl ? { webhookUrl } : {}),
          },
        });
        addToast({ type: 'success', message: 'Webhook updated successfully' });
      } else {
        await createWebhook.mutateAsync({
          name,
          webhookUrl,
          uexEndpoint: finalEndpoint,
          requiresBearerToken,
          requiresSecretKey,
          intervalSeconds: parsedInterval,
          enabled,
          formatType,
        });
        addToast({ type: 'success', message: 'Webhook created successfully' });
      }
      onSuccess();
      onClose();
    } catch {
      addToast({
        type: 'error',
        message: isEditing ? 'Failed to update webhook' : 'Failed to create webhook',
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-stc-dark border border-stc-secondary/50 rounded-xl p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold text-white mb-4">
          {isEditing ? 'Edit Webhook' : 'Create Webhook'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Commodity Prices Alert"
              className="input"
              autoFocus
            />
          </div>

          <div>
            <label className="label">
              Discord Webhook URL
              {isEditing && <span className="text-gray-500 ml-1">(leave empty to keep current)</span>}
            </label>
            <input
              type="url"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              placeholder="https://discord.com/api/webhooks/..."
              className="input"
            />
          </div>

          <div>
            <label className="label">UEX API Endpoint</label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="useCustomEndpoint"
                  checked={useCustomEndpoint}
                  onChange={(e) => setUseCustomEndpoint(e.target.checked)}
                  className="w-4 h-4 rounded border-stc-secondary bg-stc-darker text-stc-primary focus:ring-stc-primary"
                />
                <label htmlFor="useCustomEndpoint" className="text-sm text-gray-300">
                  Use custom endpoint
                </label>
              </div>

              {useCustomEndpoint ? (
                <input
                  type="text"
                  value={customEndpoint}
                  onChange={(e) => setCustomEndpoint(e.target.value)}
                  placeholder="/commodities_prices/id_commodity/123"
                  className="input font-mono text-sm"
                />
              ) : (
                <select
                  value={uexEndpoint}
                  onChange={(e) => setUexEndpoint(e.target.value)}
                  className="input"
                >
                  {COMMON_ENDPOINTS.map((ep) => (
                    <option key={ep.value} value={ep.value}>
                      {ep.label} ({ep.value})
                    </option>
                  ))}
                </select>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              See <a href="https://uexcorp.space/api/documentation/" target="_blank" rel="noopener noreferrer" className="text-stc-primary hover:underline">UEX API docs</a> for all endpoints
            </p>
          </div>

          <div>
            <label className="label">Authentication</label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="requiresBearerToken"
                  checked={requiresBearerToken}
                  onChange={(e) => setRequiresBearerToken(e.target.checked)}
                  className="w-4 h-4 rounded border-stc-secondary bg-stc-darker text-stc-primary focus:ring-stc-primary"
                />
                <label htmlFor="requiresBearerToken" className="text-gray-300">
                  Requires Bearer Token
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="requiresSecretKey"
                  checked={requiresSecretKey}
                  onChange={(e) => setRequiresSecretKey(e.target.checked)}
                  className="w-4 h-4 rounded border-stc-secondary bg-stc-darker text-stc-primary focus:ring-stc-primary"
                />
                <label htmlFor="requiresSecretKey" className="text-gray-300">
                  Requires Secret Key
                </label>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Keys are configured in the backend .env file (UEX_BEARER_TOKEN, UEX_SECRET_KEY)
            </p>
          </div>

          <div>
            <label className="label">Format</label>
            <select
              value={formatType}
              onChange={(e) => setFormatType(e.target.value as 'embed' | 'plain')}
              className="input"
            >
              <option value="embed">Embed (Rich)</option>
              <option value="plain">Plain Text (JSON)</option>
            </select>
          </div>

          <div>
            <label className="label">Auto-run Interval (optional)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={intervalSeconds}
                onChange={(e) => setIntervalSeconds(e.target.value)}
                placeholder="e.g., 300"
                min="30"
                className="input flex-1"
              />
              <span className="text-gray-400">seconds</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Leave empty for manual only. Min 30 seconds. (300 = 5 min, 3600 = 1 hour)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="enabled"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="w-4 h-4 rounded border-stc-secondary bg-stc-darker text-stc-primary focus:ring-stc-primary"
            />
            <label htmlFor="enabled" className="text-gray-300">
              Enabled
            </label>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : isEditing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
