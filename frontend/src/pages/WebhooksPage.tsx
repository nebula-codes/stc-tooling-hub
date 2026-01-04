import { useState } from 'react';
import { Card, LoadingSpinner } from '../components/common';
import { WebhookForm } from '../components/webhooks';
import { useWebhooks, useDeleteWebhook, useTestWebhook, useExecuteWebhook } from '../hooks';
import { useAppStore } from '../store';
import type { WebhookConfiguration } from '../types';

export function WebhooksPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingWebhook, setEditingWebhook] = useState<WebhookConfiguration | undefined>();

  const { data: webhooks, isLoading, refetch } = useWebhooks();
  const deleteWebhook = useDeleteWebhook();
  const testWebhook = useTestWebhook();
  const executeWebhook = useExecuteWebhook();
  const { addToast } = useAppStore();

  const handleEdit = (webhook: WebhookConfiguration) => {
    setEditingWebhook(webhook);
    setShowForm(true);
  };

  const handleDelete = async (webhook: WebhookConfiguration) => {
    if (!confirm(`Are you sure you want to delete "${webhook.name}"?`)) {
      return;
    }

    try {
      await deleteWebhook.mutateAsync(webhook.id);
      addToast({ type: 'success', message: 'Webhook deleted successfully' });
    } catch {
      addToast({ type: 'error', message: 'Failed to delete webhook' });
    }
  };

  const handleTest = async (webhook: WebhookConfiguration) => {
    try {
      addToast({ type: 'info', message: 'Sending test message...' });
      const result = await testWebhook.mutateAsync(webhook.id);
      if (result.success) {
        addToast({ type: 'success', message: 'Test message sent successfully!' });
      } else {
        addToast({ type: 'error', message: result.message || 'Test failed' });
      }
    } catch {
      addToast({ type: 'error', message: 'Failed to send test message' });
    }
  };

  const handleExecute = async (webhook: WebhookConfiguration) => {
    try {
      addToast({ type: 'info', message: `Fetching from ${webhook.uexEndpoint}...` });
      const result = await executeWebhook.mutateAsync(webhook.id);
      if (result.success) {
        addToast({ type: 'success', message: 'Data fetched and sent to Discord!' });
      } else {
        addToast({ type: 'error', message: result.message || 'Execution failed' });
      }
    } catch {
      addToast({ type: 'error', message: 'Failed to execute webhook' });
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingWebhook(undefined);
  };

  const handleFormSuccess = () => {
    refetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Discord Webhooks</h1>
          <p className="text-gray-400 mt-1">
            Fetch data from UEX API and forward to Discord
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Webhook
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : webhooks && webhooks.length > 0 ? (
        <div className="grid gap-4">
          {webhooks.map((webhook) => (
            <Card key={webhook.id}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-3 h-3 rounded-full mt-1.5 ${
                      webhook.enabled ? 'bg-stc-success' : 'bg-gray-500'
                    }`}
                  />
                  <div>
                    <h3 className="font-medium text-white">{webhook.name}</h3>
                    <p className="text-sm text-gray-400 font-mono mt-1">
                      {webhook.uexEndpoint}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 flex-wrap">
                      {!webhook.requiresBearerToken && !webhook.requiresSecretKey && (
                        <span>🔓 No Auth</span>
                      )}
                      {webhook.requiresBearerToken && (
                        <span className="text-stc-primary">🔑 Bearer</span>
                      )}
                      {webhook.requiresSecretKey && (
                        <span className="text-stc-primary">🔐 Secret Key</span>
                      )}
                      <span>•</span>
                      <span>{webhook.formatType === 'embed' ? '📊 Embed' : '📝 Plain'}</span>
                      {webhook.intervalSeconds && (
                        <>
                          <span>•</span>
                          <span className="text-stc-success">
                            ⏱️ Every {webhook.intervalSeconds >= 3600
                              ? `${Math.floor(webhook.intervalSeconds / 3600)}h`
                              : webhook.intervalSeconds >= 60
                                ? `${Math.floor(webhook.intervalSeconds / 60)}m`
                                : `${webhook.intervalSeconds}s`}
                          </span>
                        </>
                      )}
                      {webhook.lastRunAt && (
                        <>
                          <span>•</span>
                          <span>Last: {new Date(webhook.lastRunAt).toLocaleTimeString()}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleExecute(webhook)}
                    className="btn-primary text-sm px-3 py-1.5"
                    disabled={executeWebhook.isPending || !webhook.enabled}
                    title={!webhook.enabled ? 'Webhook is disabled' : 'Execute webhook'}
                  >
                    Run
                  </button>
                  <button
                    onClick={() => handleTest(webhook)}
                    className="btn-ghost text-sm px-3 py-1.5"
                    disabled={testWebhook.isPending}
                  >
                    Test
                  </button>
                  <button
                    onClick={() => handleEdit(webhook)}
                    className="btn-ghost text-sm px-3 py-1.5"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(webhook)}
                    className="btn-ghost text-sm px-3 py-1.5 text-stc-error hover:bg-stc-error/10"
                    disabled={deleteWebhook.isPending}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <div className="text-center py-12">
            <svg
              className="w-16 h-16 text-gray-600 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
              />
            </svg>
            <h2 className="text-lg font-semibold text-white mb-2">
              No Webhooks Configured
            </h2>
            <p className="text-gray-400 max-w-md mx-auto mb-4">
              Create a webhook to fetch data from UEX API and forward it to your Discord server.
            </p>
            <button className="btn-secondary" onClick={() => setShowForm(true)}>
              Create Your First Webhook
            </button>
          </div>
        </Card>
      )}

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-stc-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-stc-primary font-bold">1</span>
            </div>
            <h3 className="font-medium text-white mb-2">Configure Webhook</h3>
            <p className="text-sm text-gray-400">
              Add Discord webhook URL and choose a UEX API endpoint
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-stc-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-stc-primary font-bold">2</span>
            </div>
            <h3 className="font-medium text-white mb-2">Click Run</h3>
            <p className="text-sm text-gray-400">
              Fetches data from UEX API using your configured endpoint
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-stc-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-stc-primary font-bold">3</span>
            </div>
            <h3 className="font-medium text-white mb-2">Get Results</h3>
            <p className="text-sm text-gray-400">
              Data is formatted and sent to your Discord channel
            </p>
          </div>
        </div>
      </Card>

      {showForm && (
        <WebhookForm
          webhook={editingWebhook}
          onClose={handleCloseForm}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  );
}
