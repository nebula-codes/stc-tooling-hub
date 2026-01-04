import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notificationsApi } from '../api';

export const useNotificationHistory = (page: number = 1, pageSize: number = 20, search?: string) => {
  return useQuery({
    queryKey: ['notifications', 'history', page, pageSize, search],
    queryFn: () => notificationsApi.getHistory(page, pageSize, search),
    staleTime: 30 * 1000,
  });
};

export const useNotificationStatistics = () => {
  return useQuery({
    queryKey: ['notifications', 'statistics'],
    queryFn: notificationsApi.getStatistics,
    staleTime: 60 * 1000,
  });
};

export const useUnreadNotificationCount = () => {
  return useQuery({
    queryKey: ['notifications', 'unread-count'],
    queryFn: notificationsApi.getUnreadCount,
    staleTime: 60 * 1000,
  });
};

export const useClearNotificationHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notificationsApi.clearHistory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
};
