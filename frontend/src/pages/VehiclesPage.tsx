import { Card } from '../components/common';

export function VehiclesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Vehicles</h1>
        <p className="text-gray-400 mt-1">
          Browse ships and ground vehicles with pricing information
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
              d="M5 3l14 9-14 9V3z"
            />
          </svg>
          <h2 className="text-lg font-semibold text-white mb-2">
            Vehicles Data Coming Soon
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            This page will display vehicle information including ships, ground vehicles,
            pricing, and specifications.
          </p>
        </div>
      </Card>
    </div>
  );
}
