import { fetchApi } from './client';
import type { Location, Terminal } from '../types';

export const locationsApi = {
  getAll: (): Promise<Location[]> => fetchApi('/locations'),

  getTerminals: (): Promise<Terminal[]> => fetchApi('/locations/terminals'),

  getCities: (): Promise<Location[]> => fetchApi('/locations/cities'),

  getStations: (): Promise<Location[]> => fetchApi('/locations/stations'),
};
