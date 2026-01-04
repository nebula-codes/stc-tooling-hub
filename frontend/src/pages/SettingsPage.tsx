import { Card } from '../components/common';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">
          Configure application preferences
        </p>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">API Configuration</h2>
        <div className="space-y-4">
          <div>
            <label className="label">UEX API Status</label>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-stc-success rounded-full" />
              <span className="text-gray-300">Connected</span>
            </div>
          </div>
          <div>
            <label className="label">API Rate Limit</label>
            <p className="text-gray-300">10 requests per minute</p>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">Cache Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="label">Cache Status</label>
            <p className="text-gray-300">Active</p>
          </div>
          <button className="btn-secondary">
            Clear Cache
          </button>
        </div>
      </Card>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">About</h2>
        <div className="space-y-2 text-gray-400">
          <p><span className="text-gray-300">Version:</span> 1.0.0</p>
          <p><span className="text-gray-300">Organization:</span> Stellar Tech Corporation</p>
          <p>
            <span className="text-gray-300">Data Source:</span>{' '}
            <a
              href="https://uexcorp.space"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stc-primary hover:underline"
            >
              UEX Corp
            </a>
          </p>
        </div>
      </Card>
    </div>
  );
}
