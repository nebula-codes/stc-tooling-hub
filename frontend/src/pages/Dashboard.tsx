import { Card, StatCard } from '../components/common';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">
          Welcome to the STC Operations Hub
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Tracked Commodities"
          value="--"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          }
        />
        <StatCard
          label="Active Locations"
          value="--"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
          }
        />
        <StatCard
          label="Configured Webhooks"
          value="--"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          }
        />
        <StatCard
          label="API Status"
          value="Connected"
          icon={
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a
              href="/commodities"
              className="flex items-center gap-3 p-3 rounded-lg bg-stc-secondary/30 hover:bg-stc-secondary/50 transition-colors"
            >
              <div className="p-2 bg-stc-primary/20 rounded-lg">
                <svg className="w-5 h-5 text-stc-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-white">View Commodities</p>
                <p className="text-sm text-gray-400">Browse commodity prices and trading data</p>
              </div>
            </a>
            <a
              href="/webhooks"
              className="flex items-center gap-3 p-3 rounded-lg bg-stc-secondary/30 hover:bg-stc-secondary/50 transition-colors"
            >
              <div className="p-2 bg-stc-accent/20 rounded-lg">
                <svg className="w-5 h-5 text-stc-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <div>
                <p className="font-medium text-white">Configure Webhooks</p>
                <p className="text-sm text-gray-400">Set up Discord notifications</p>
              </div>
            </a>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-white mb-4">System Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-stc-success rounded-full" />
                <span className="text-gray-300">UEX API</span>
              </div>
              <span className="text-sm text-stc-success">Operational</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-stc-success rounded-full" />
                <span className="text-gray-300">Backend Server</span>
              </div>
              <span className="text-sm text-stc-success">Running</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-stc-success rounded-full" />
                <span className="text-gray-300">Database</span>
              </div>
              <span className="text-sm text-stc-success">Connected</span>
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="text-lg font-semibold text-white mb-4">About STC Operations Hub</h2>
        <div className="prose prose-invert max-w-none">
          <p className="text-gray-400">
            The STC Operations Hub is your central command for Star Citizen economic and trading data.
            Powered by the UEX Corp API, this application provides real-time commodity prices,
            location information, vehicle data, and more.
          </p>
          <p className="text-gray-400 mt-3">
            Configure Discord webhooks to receive automated updates on market conditions,
            trade opportunities, and other important information directly in your organization's
            Discord server.
          </p>
        </div>
      </Card>
    </div>
  );
}
