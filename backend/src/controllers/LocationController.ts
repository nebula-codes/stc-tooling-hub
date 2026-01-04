import { Request, Response } from 'express';
import { locationService } from '../services/index.js';
import { asyncHandler } from '../utils/index.js';
import { ApiError } from '../utils/ApiError.js';

export class LocationController {
  getAll = asyncHandler(async (_req: Request, res: Response) => {
    const locations = await locationService.getAllLocations();

    res.json({
      success: true,
      data: locations,
      meta: {
        starSystems: locations.starSystems.length,
        planets: locations.planets.length,
        moons: locations.moons.length,
        cities: locations.cities.length,
        spaceStations: locations.spaceStations.length,
      },
    });
  });

  getStarSystems = asyncHandler(async (_req: Request, res: Response) => {
    const starSystems = await locationService.getStarSystems();

    res.json({
      success: true,
      data: starSystems,
      meta: { count: starSystems.length },
    });
  });

  getPlanets = asyncHandler(async (_req: Request, res: Response) => {
    const planets = await locationService.getPlanets();

    res.json({
      success: true,
      data: planets,
      meta: { count: planets.length },
    });
  });

  getMoons = asyncHandler(async (_req: Request, res: Response) => {
    const moons = await locationService.getMoons();

    res.json({
      success: true,
      data: moons,
      meta: { count: moons.length },
    });
  });

  getCities = asyncHandler(async (_req: Request, res: Response) => {
    const cities = await locationService.getCities();

    res.json({
      success: true,
      data: cities,
      meta: { count: cities.length },
    });
  });

  getStations = asyncHandler(async (_req: Request, res: Response) => {
    const stations = await locationService.getSpaceStations();

    res.json({
      success: true,
      data: stations,
      meta: { count: stations.length },
    });
  });

  getTerminals = asyncHandler(async (_req: Request, res: Response) => {
    const terminals = await locationService.getTerminals();

    res.json({
      success: true,
      data: terminals,
      meta: { count: terminals.length },
    });
  });

  getTerminalById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const terminal = await locationService.getTerminalById(id);

    if (!terminal) {
      throw ApiError.notFound(`Terminal with ID ${id} not found`);
    }

    res.json({
      success: true,
      data: terminal,
    });
  });

  searchTerminals = asyncHandler(async (req: Request, res: Response) => {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      throw ApiError.badRequest('Search query is required');
    }

    const terminals = await locationService.searchTerminals(q);

    res.json({
      success: true,
      data: terminals,
      meta: { count: terminals.length, query: q },
    });
  });
}

export const locationController = new LocationController();
