import { Request, Response, NextFunction } from 'express';
import { verifyAccessToken, JwtPayloadUser } from '../utils/jwt';

export type AuthedRequest = Request & { authUser?: JwtPayloadUser };

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing access token' });
  }

  try {
    const token = auth.slice('Bearer '.length);
    req.authUser = verifyAccessToken(token);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid access token' });
  }
}
