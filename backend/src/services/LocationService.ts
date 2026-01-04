import { uexApiClient } from '../clients/uex/index.js';
import { cacheService } from './CacheService.js';
import { CACHE_KEYS, CACHE_TTL } from '../config/constants.js';
import type {
  UexTerminal,
  UexPlanet,
  UexMoon,
  UexCity,
  UexSpaceStation,
  UexStarSystem,
} from '../types/index.js';

export class LocationService {
  async getStarSystems(): Promise<UexStarSystem[]> {
    return cacheService.getOrFetch(
      'star_systems:all',
      () => uexApiClient.get<UexStarSystem[]>('/star_systems'),
      CACHE_TTL.STATIC
    );
  }

  async getPlanets(): Promise<UexPlanet[]> {
    return cacheService.getOrFetch(
      'planets:all',
      () => uexApiClient.get<UexPlanet[]>('/planets'),
      CACHE_TTL.STATIC
    );
  }

  async getMoons(): Promise<UexMoon[]> {
    return cacheService.getOrFetch(
      'moons:all',
      () => uexApiClient.get<UexMoon[]>('/moons'),
      CACHE_TTL.STATIC
    );
  }

  async getCities(): Promise<UexCity[]> {
    return cacheService.getOrFetch(
      CACHE_KEYS.CITIES,
      () => uexApiClient.get<UexCity[]>('/cities'),
      CACHE_TTL.STATIC
    );
  }

  async getSpaceStations(): Promise<UexSpaceStation[]> {
    return cacheService.getOrFetch(
      CACHE_KEYS.STATIONS,
      () => uexApiClient.get<UexSpaceStation[]>('/space_stations'),
      CACHE_TTL.STATIC
    );
  }

  async getTerminals(): Promise<UexTerminal[]> {
    return cacheService.getOrFetch(
      CACHE_KEYS.TERMINALS,
      () => uexApiClient.get<UexTerminal[]>('/terminals'),
      CACHE_TTL.STATIC
    );
  }

  async getTerminalById(id: string): Promise<UexTerminal | null> {
    const terminals = await this.getTerminals();
    return terminals.find((t) => t.id.toString() === id) ?? null;
  }

  async getTerminalsByType(type: string): Promise<UexTerminal[]> {
    const terminals = await this.getTerminals();
    return terminals.filter((t) => t.type.toLowerCase() === type.toLowerCase());
  }

  async searchTerminals(query: string): Promise<UexTerminal[]> {
    const terminals = await this.getTerminals();
    const lowerQuery = query.toLowerCase();

    return terminals.filter(
      (t) =>
        t.name.toLowerCase().includes(lowerQuery) ||
        t.code.toLowerCase().includes(lowerQuery) ||
        (t.star_system_name && t.star_system_name.toLowerCase().includes(lowerQuery))
    );
  }

  async getAvailableTerminals(): Promise<UexTerminal[]> {
    const terminals = await this.getTerminals();
    return terminals.filter((t) => t.is_available === 1);
  }

  async getAllLocations(): Promise<{
    starSystems: UexStarSystem[];
    planets: UexPlanet[];
    moons: UexMoon[];
    cities: UexCity[];
    spaceStations: UexSpaceStation[];
  }> {
    const [starSystems, planets, moons, cities, spaceStations] = await Promise.all([
      this.getStarSystems(),
      this.getPlanets(),
      this.getMoons(),
      this.getCities(),
      this.getSpaceStations(),
    ]);

    return { starSystems, planets, moons, cities, spaceStations };
  }
}

export const locationService = new LocationService();
