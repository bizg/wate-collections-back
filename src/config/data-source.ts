import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from './env';
import { User } from '../entities/User';
import { WasteRequest } from '../entities/WasteRequest';
import { PasswordResetToken } from '../entities/PasswordResetToken';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: env.db.host,
  port: env.db.port,
  username: env.db.username,
  password: env.db.password,
  database: env.db.database,
  entities: [User, WasteRequest, PasswordResetToken],
  synchronize: true,
  logging: false
});