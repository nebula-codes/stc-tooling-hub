import { fetchApi } from './client';
import type { Commodity, CommodityPrice } from '../types';

export const commoditiesApi = {
  getAll: (): Promise<Commodity[]> => fetchApi('/commodities'),

  getById: (id: string): Promise<Commodity> => fetchApi(`/commodities/${id}`),

  getPrices: (commodityId?: string): Promise<CommodityPrice[]> =>
    commodityId
      ? fetchApi(`/commodities/${commodityId}/prices`)
      : fetchApi('/commodities/prices'),
};
