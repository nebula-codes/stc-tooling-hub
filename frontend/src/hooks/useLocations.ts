import { useQuery } from '@tanstack/react-query';
import { locationsApi } from '../api';

export const useLocations = () => {
  return useQuery({
    queryKey: ['locations'],
    queryFn: locationsApi.getAll,
    staleTime: 24 * 60 * 60 * 1000, // 24 hours - locations rarely change
  });
};

export const useTerminals = () => {
  return useQuery({
    queryKey: ['terminals'],
    queryFn: locationsApi.getTerminals,
    staleTime: 24 * 60 * 60 * 1000,
  });
};

export const useCities = () => {
  return useQuery({
    queryKey: ['cities'],
    queryFn: locationsApi.getCities,
    staleTime: 24 * 60 * 60 * 1000,
  });
};

export const useStations = () => {
  return useQuery({
    queryKey: ['stations'],
    queryFn: locationsApi.getStations,
    staleTime: 24 * 60 * 60 * 1000,
  });
};
