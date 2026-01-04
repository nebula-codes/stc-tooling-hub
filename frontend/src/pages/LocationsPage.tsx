import { Card } from '../components/common';

export function LocationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Locations</h1>
        <p className="text-gray-400 mt-1">
          Explore planets, moons, stations, and terminals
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
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <h2 className="text-lg font-semibold text-white mb-2">
            Locations Data Coming Soon
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            This page will display location information including planets, moons,
            space stations, cities, and trading terminals.
          </p>
        </div>
      </Card>
    </div>
  );
}
