import { apiClient } from './client';
import type { NotificationHistoryItem, NotificationStatistics } from '../types';

interface NotificationsResponse {
  success: boolean;
  data: NotificationHistoryItem[];
  meta: {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  };
}

interface UnreadCountResponse {
  success: boolean;
  data: {
    unreadCount: number;
  };
}

interface StatisticsResponse {
  success: boolean;
  data: NotificationStatistics;
}

export const notificationsApi = {
  getHistory: async (page: number = 1, pageSize: number = 20, search?: string): Promise<NotificationsResponse> => {
    const response = await apiClient.get<NotificationsResponse>('/notifications', {
      params: { page, pageSize, search: search || undefined },
    });
    return response.data;
  },

  getStatistics: async (): Promise<NotificationStatistics> => {
    const response = await apiClient.get<StatisticsResponse>('/notifications/statistics');
    return response.data.data;
  },

  getUnreadCount: async (): Promise<number> => {
    const response = await apiClient.get<UnreadCountResponse>('/notifications/unread-count');
    return response.data.data.unreadCount;
  },

  clearHistory: async (): Promise<void> => {
    await apiClient.delete('/notifications');
  },
};
