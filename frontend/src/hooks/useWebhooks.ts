import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { webhooksApi } from '../api';
import type { CreateWebhookInput, UpdateWebhookInput } from '../types';

export const useWebhooks = () => {
  return useQuery({
    queryKey: ['webhooks'],
    queryFn: webhooksApi.getAll,
    staleTime: 30 * 1000,
  });
};

export const useWebhook = (id: string) => {
  return useQuery({
    queryKey: ['webhooks', id],
    queryFn: () => webhooksApi.getById(id),
    enabled: !!id,
  });
};

export const useCreateWebhook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateWebhookInput) => webhooksApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
    },
  });
};

export const useUpdateWebhook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateWebhookInput }) =>
      webhooksApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
    },
  });
};

export const useDeleteWebhook = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => webhooksApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['webhooks'] });
    },
  });
};

export const useTestWebhook = () => {
  return useMutation({
    mutationFn: (id: string) => webhooksApi.test(id),
  });
};

export const useExecuteWebhook = () => {
  return useMutation({
    mutationFn: (id: string) => webhooksApi.execute(id),
  });
};
