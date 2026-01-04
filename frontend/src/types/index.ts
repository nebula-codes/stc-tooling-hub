// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}

// Commodity Types
export interface Commodity {
  id: string;
  name: string;
  code: string;
  kind: string;
  trade_price_buy: number;
  trade_price_sell: number;
  is_available: boolean;
}

export interface CommodityPrice {
  id: string;
  commodity_id: string;
  commodity_name: string;
  terminal_id: string;
  terminal_name: string;
  location_name: string;
  price_buy: number;
  price_sell: number;
  scu_buy: number;
  scu_sell: number;
  status: string;
  date_modified: string;
}

// Location Types
export interface Location {
  id: string;
  name: string;
  code: string;
  type: string;
  parent_id?: string;
  parent_name?: string;
  system_name?: string;
  is_available: boolean;
}

export interface Terminal {
  id: string;
  name: string;
  code: string;
  type: string;
  location_id: string;
  location_name: string;
  is_available: boolean;
}

// Vehicle Types
export interface Vehicle {
  id: string;
  name: string;
  manufacturer: string;
  size: string;
  cargo_capacity: number;
  price: number;
  is_available: boolean;
}

// Webhook Types
export interface WebhookConfiguration {
  id: string;
  name: string;
  enabled: boolean;
  uexEndpoint: string;
  requiresBearerToken: boolean;
  requiresSecretKey: boolean;
  intervalSeconds: number | null;
  lastRunAt: string | null;
  formatType: 'embed' | 'plain';
  createdAt: string;
  updatedAt: string;
}

export interface CreateWebhookInput {
  name: string;
  webhookUrl: string;
  uexEndpoint: string;
  requiresBearerToken?: boolean;
  requiresSecretKey?: boolean;
  intervalSeconds?: number | null;
  enabled?: boolean;
  formatType?: 'embed' | 'plain';
}

export interface UpdateWebhookInput {
  name?: string;
  webhookUrl?: string;
  uexEndpoint?: string;
  requiresBearerToken?: boolean;
  requiresSecretKey?: boolean;
  intervalSeconds?: number | null;
  enabled?: boolean;
  formatType?: 'embed' | 'plain';
}

// Notification Types
export interface NotificationHistoryItem {
  id: string;
  uexId: number;
  sender: string;
  message: string;
  redirectUrl: string | null;
  dateAdded: string;
  dateRead: string | null;
  createdAt: string;
}

export interface NotificationStatistics {
  total: number;
  unread: number;
  read: number;
  topSenders: Array<{ sender: string; count: number }>;
  last24Hours: number;
  last7Days: number;
  last30Days: number;
  byDay: Array<{ date: string; count: number }>;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// UI Types
export interface NavItem {
  label: string;
  path: string;
  icon: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
