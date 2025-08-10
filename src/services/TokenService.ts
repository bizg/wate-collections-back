import { injectable } from 'tsyringe';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
export interface AuthPayload { id: number; email: string; }
@injectable()
export class TokenService {
  signAccessToken(payload: AuthPayload): string {
    const exp = /^\d+$/.test(String(env.jwt.expiresIn))
      ? Number(env.jwt.expiresIn)
      : (env.jwt.expiresIn as any);
    return jwt.sign(payload, env.jwt.secret, { expiresIn: exp });
  }


  verifyAccessToken(token: string): AuthPayload {
    return jwt.verify(token, env.jwt.secret) as AuthPayload;
  }
}