import './container';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes';
import { errorHandler } from './middlewares/error-handler';
import { env } from './config/env';

export const createApp = () => {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: env.corsOrigin, credentials: true }));
  app.use(express.json());
  app.use(morgan('dev'));
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));
  app.use('/api', routes);
  app.use(errorHandler);
  return app;
};