import { NextFunction, Request, Response } from 'express';
import { container } from 'tsyringe';
import { TokenService } from '../services/TokenService';
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
    
    const header = req.headers['authorization'];
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Missing or invalid Authorization header' });
    }
    const token = header.replace('Bearer ', '').trim();
    const tokenService = container.resolve(TokenService);
    try {
        const payload = tokenService.verifyAccessToken(token);
        req.user = payload;
        next();

    } catch {
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};