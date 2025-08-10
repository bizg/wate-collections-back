import 'dotenv/config';

const clean = (v?: string, fallback = '15m') =>
  (v ?? fallback).trim().replace(/^['"]|['"]$/g, '');

export const env = {
  port: Number(process.env.PORT || 3000),
  corsOrigin: process.env.CORS_ORIGIN || '*',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'waste_db'
  },
  jwt: {
    secret: clean(process.env.JWT_SECRET, 'dev-secret'),
    expiresIn: clean(process.env.JWT_EXPIRES_IN, '15m') // <- limpia comillas/espacios
  },
  bcryptRounds: Number(process.env.BCRYPT_SALT_ROUNDS || 10),
  reset: {
    ttlMinutes: Number(process.env.RESET_TOKEN_TTL_MINUTES || 30),
    appBaseUrl: process.env.APP_BASE_URL || 'http://localhost:5173'
  }
};
