import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export type JwtPayloadUser = {
  userId: string;
  email: string;
};

export function signAccessToken(payload: JwtPayloadUser): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN as any,
  });
}

export function verifyAccessToken(token: string): JwtPayloadUser {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayloadUser;
}
