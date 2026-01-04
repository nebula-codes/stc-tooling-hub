import { Card } from '../components/common';

export function CommoditiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Commodities</h1>
        <p className="text-gray-400 mt-1">
          Browse and search commodity prices across the verse
        </p>
      </div>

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
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          <h2 className="text-lg font-semibold text-white mb-2">
            Commodities Data Coming Soon
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            This page will display commodity information including prices, trade routes,
            and market trends once the UEX API integration is complete.
          </p>
        </div>
      </Card>
    </div>
  );
}
