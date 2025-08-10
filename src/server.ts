import 'reflect-metadata';
import { AppDataSource } from './config/data-source';
import { createApp } from './app';
import { env } from './config/env';
import { ensureDatabase } from './config/ensure-database';

async function bootstrap() {
  try {
    await ensureDatabase();
    await AppDataSource.initialize();
    const app = createApp();
    app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}`));
  } catch (err) {
    console.error('Failed to start', err);
    process.exit(1);
  }
}
bootstrap();