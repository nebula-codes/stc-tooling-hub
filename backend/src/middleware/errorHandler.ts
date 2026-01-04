import { Request, Response, NextFunction, ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { logger } from '../config/logger.js';
import { ApiError, ErrorCode } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../config/constants.js';
import { config } from '../config/index.js';

interface ErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export const errorHandler: ErrorRequestHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode: number = HTTP_STATUS.INTERNAL_ERROR;
  let errorCode: ErrorCode = ErrorCode.INTERNAL_ERROR;
  let message = 'An unexpected error occurred';
  let details: unknown = undefined;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    errorCode = err.code;
    message = err.message;
    details = err.details;

    if (err.isOperational) {
      logger.warn('Operational error', {
        code: errorCode,
        message,
        path: req.path,
        method: req.method,
      });
    } else {
      logger.error('Non-operational error', {
        code: errorCode,
        message,
        stack: err.stack,
        path: req.path,
        method: req.method,
      });
    }
  } else if (err instanceof ZodError) {
    statusCode = HTTP_STATUS.BAD_REQUEST;
    errorCode = ErrorCode.VALIDATION_ERROR;
    message = 'Validation failed';
    details = err.errors.map((e) => ({
      path: e.path.join('.'),
      message: e.message,
    }));

    logger.warn('Validation error', {
      path: req.path,
      method: req.method,
      errors: details,
    });
  } else {
    logger.error('Unhandled error', {
      message: err.message,
      stack: err.stack,
      path: req.path,
      method: req.method,
    });
  }

  const response: ErrorResponse = {
    success: false,
    error: {
      code: errorCode,
      message,
      ...(config.nodeEnv === 'development' && details ? { details } : {}),
    },
  };

  res.status(statusCode).json(response);
};
