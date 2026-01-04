import { Request, Response } from 'express';
import { commodityService } from '../services/index.js';
import { asyncHandler } from '../utils/index.js';
import { ApiError } from '../utils/ApiError.js';

export class CommodityController {
  getAll = asyncHandler(async (_req: Request, res: Response) => {
    const commodities = await commodityService.getAll();
    res.json({
      success: true,
      data: commodities,
      meta: { count: commodities.length },
    });
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const commodity = await commodityService.getById(id);

    if (!commodity) {
      throw ApiError.notFound(`Commodity with ID ${id} not found`);
    }

    res.json({
      success: true,
      data: commodity,
    });
  });

  getPrices = asyncHandler(async (req: Request, res: Response) => {
    const { commodityId } = req.query;
    const prices = await commodityService.getPrices(commodityId as string | undefined);

    res.json({
      success: true,
      data: prices,
      meta: { count: prices.length },
    });
  });

  getPricesById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const prices = await commodityService.getPrices(id);

    res.json({
      success: true,
      data: prices,
      meta: { count: prices.length },
    });
  });

  search = asyncHandler(async (req: Request, res: Response) => {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      throw ApiError.badRequest('Search query is required');
    }

    const commodities = await commodityService.search(q);

    res.json({
      success: true,
      data: commodities,
      meta: { count: commodities.length, query: q },
    });
  });
}

export const commodityController = new CommodityController();
