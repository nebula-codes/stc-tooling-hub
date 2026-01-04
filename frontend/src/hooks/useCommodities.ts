import { useQuery } from '@tanstack/react-query';
import { commoditiesApi } from '../api';

export const useCommodities = () => {
  return useQuery({
    queryKey: ['commodities'],
    queryFn: commoditiesApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCommodity = (id: string) => {
  return useQuery({
    queryKey: ['commodities', id],
    queryFn: () => commoditiesApi.getById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};

export const useCommodityPrices = (commodityId?: string) => {
  return useQuery({
    queryKey: ['commodities', 'prices', commodityId],
    queryFn: () => commoditiesApi.getPrices(commodityId),
    staleTime: 2 * 60 * 1000, // 2 minutes - prices change frequently
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  });
};
