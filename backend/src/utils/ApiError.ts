import { HTTP_STATUS } from '../config/constants.js';

export enum ErrorCode {
  UEX_API_ERROR = 'UEX_API_ERROR',
  UEX_RATE_LIMIT = 'UEX_RATE_LIMIT',
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  WEBHOOK_DELIVERY_FAILED = 'WEBHOOK_DELIVERY_FAILED',
  NOT_FOUND = 'NOT_FOUND',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  BAD_REQUEST = 'BAD_REQUEST',
}

export class ApiError extends Error {
  public readonly code: ErrorCode;
  public readonly statusCode: number;
  public readonly details?: unknown;
  public readonly isOperational: boolean;

  constructor(
    code: ErrorCode,
    message: string,
    statusCode: number = HTTP_STATUS.INTERNAL_ERROR,
    details?: unknown
  ) {
    super(message);
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
    this.isOperational = true;

    Object.setPrototypeOf(this, ApiError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string, details?: unknown): ApiError {
    return new ApiError(ErrorCode.BAD_REQUEST, message, HTTP_STATUS.BAD_REQUEST, details);
  }

  static notFound(message: string = 'Resource not found'): ApiError {
    return new ApiError(ErrorCode.NOT_FOUND, message, HTTP_STATUS.NOT_FOUND);
  }

  static internal(message: string = 'Internal server error'): ApiError {
    return new ApiError(ErrorCode.INTERNAL_ERROR, message, HTTP_STATUS.INTERNAL_ERROR);
  }

  static uexApiError(message: string, details?: unknown): ApiError {
    return new ApiError(ErrorCode.UEX_API_ERROR, message, HTTP_STATUS.BAD_GATEWAY, details);
  }

  static validationError(message: string, details?: unknown): ApiError {
    return new ApiError(ErrorCode.VALIDATION_ERROR, message, HTTP_STATUS.BAD_REQUEST, details);
  }
}
