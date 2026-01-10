import { NextFunction, Request, Response } from 'express';
import { AppError } from './appError.js';

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  console.log('Unhandled Error:', err);

  return res.status(500).json({
    message: 'Internal server error',
  });
}
