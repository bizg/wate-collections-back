import 'express';
import type { AuthPayload } from '../../services/TokenService';

declare module 'express-serve-static-core' {
    interface Request {
        user?: AuthPayload;
    }
}