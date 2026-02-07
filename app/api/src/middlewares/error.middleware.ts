import { Request, Response, NextFunction } from 'express';
import { env } from '../config/env';

export function notFoundMiddleware(_req: Request, res: Response) {
  res.status(404).json({ error: 'Route not found' });
}

export function errorMiddleware(err: any, _req: Request, res: Response, _next: NextFunction) {
  const message = err?.message ?? String(err);
  const code = err?.code;
  const stack = err?.stack;

  console.error('[Error]', { code, message });
  if (stack) console.error(stack);

  const detail = env.NODE_ENV === 'development' ? { code, message } : undefined;

  res.status(500).json({
    error: 'Internal server error',
    ...(detail ? { detail } : {}),
  });
}
