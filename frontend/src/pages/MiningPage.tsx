import { Card } from '../components/common';

export function MiningPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Mining</h1>
        <p className="text-gray-400 mt-1">
          Refinery information, mining yields, and ore prices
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
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
          <h2 className="text-lg font-semibold text-white mb-2">
            Mining Data Coming Soon
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            This page will display mining information including refineries,
            refining methods, ore prices, and mining yields.
          </p>
        </div>
      </Card>
    </div>
  );
}
