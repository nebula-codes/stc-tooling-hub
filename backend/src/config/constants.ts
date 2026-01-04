export const CACHE_KEYS = {
  COMMODITIES: 'commodities:all',
  COMMODITY_PRICES: 'commodities:prices',
  COMMODITY_BY_ID: (id: string) => `commodities:${id}`,
  COMMODITY_PRICES_BY_ID: (id: string) => `commodities:prices:${id}`,
  LOCATIONS: 'locations:all',
  TERMINALS: 'terminals:all',
  TERMINAL_BY_ID: (id: string) => `terminals:${id}`,
  CITIES: 'cities:all',
  STATIONS: 'stations:all',
  VEHICLES: 'vehicles:all',
  VEHICLE_BY_ID: (id: string) => `vehicles:${id}`,
  VEHICLE_PRICES: 'vehicles:prices',
  REFINERIES: 'refineries:all',
  MINING_METHODS: 'mining:methods',
  MINING_YIELDS: 'mining:yields',
} as const;

export const CACHE_TTL = {
  STATIC: 86400,      // 24 hours - locations, planets, systems
  PRICES: 300,        // 5 minutes - commodity prices
  VEHICLES: 3600,     // 1 hour - vehicle prices
  MINING: 21600,      // 6 hours - mining yields
  DEFAULT: 300,       // 5 minutes
} as const;

export const UEX_RATE_LIMIT = {
  MAX_REQUESTS: 10,
  PER_MINUTES: 1,
  MIN_TIME_MS: 6000,  // 6 seconds between requests
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;
