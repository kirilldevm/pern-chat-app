import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/index.js';

export function handleErrors(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    const body: Record<string, unknown> = {
      success: false,
      message: err.message,
    };

    if ('details' in err && err.details) {
      body.details = err.details;
    }

    res.status(err.statusCode).json(body);
    return;
  }

  // Unknown errors - avoid leaking internal details in production
  const isProduction = process.env.NODE_ENV === 'production';
  const message = isProduction ? 'Internal Server Error' : err.message;

  res.status(500).json({
    success: false,
    message,
    ...(isProduction ? {} : { stack: err.stack }),
  });
}
