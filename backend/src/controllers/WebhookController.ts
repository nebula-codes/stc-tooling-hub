import { Request, Response } from 'express';
import { webhookService } from '../services/WebhookService.js';
import { asyncHandler } from '../utils/index.js';
import { ApiError } from '../utils/ApiError.js';

export class WebhookController {
  getAll = asyncHandler(async (_req: Request, res: Response) => {
    const webhooks = await webhookService.getAll();
    res.json({
      success: true,
      data: webhooks,
      meta: { count: webhooks.length },
    });
  });

  getById = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const webhook = await webhookService.getById(id);

    if (!webhook) {
      throw ApiError.notFound(`Webhook with ID ${id} not found`);
    }

    res.json({
      success: true,
      data: webhook,
    });
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const { name, webhookUrl, uexEndpoint, requiresBearerToken, requiresSecretKey, intervalSeconds, enabled, formatType } = req.body;

    if (!name || !webhookUrl || !uexEndpoint) {
      throw ApiError.badRequest('Name, webhookUrl, and uexEndpoint are required');
    }

    const webhook = await webhookService.create({
      name,
      webhookUrl,
      uexEndpoint,
      requiresBearerToken,
      requiresSecretKey,
      intervalSeconds: intervalSeconds ? parseInt(intervalSeconds, 10) : null,
      enabled,
      formatType,
    });

    res.status(201).json({
      success: true,
      data: webhook,
    });
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, webhookUrl, uexEndpoint, requiresBearerToken, requiresSecretKey, intervalSeconds, enabled, formatType } = req.body;

    const webhook = await webhookService.update(id, {
      name,
      webhookUrl,
      uexEndpoint,
      requiresBearerToken,
      requiresSecretKey,
      intervalSeconds: intervalSeconds !== undefined ? (intervalSeconds ? parseInt(intervalSeconds, 10) : null) : undefined,
      enabled,
      formatType,
    });

    res.json({
      success: true,
      data: webhook,
    });
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    await webhookService.delete(id);

    res.json({
      success: true,
      data: { id, deleted: true },
    });
  });

  // Test webhook (sends test message to Discord without fetching from UEX)
  test = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await webhookService.test(id);

    res.json({
      success: result.success,
      data: result,
    });
  });

  // Execute webhook (fetches from UEX and forwards to Discord)
  execute = asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await webhookService.execute(id);

    res.json({
      success: result.success,
      data: result,
    });
  });
}

export const webhookController = new WebhookController();
