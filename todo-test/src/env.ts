import 'dotenv/config';

import { z as zod } from 'zod';

const envSchema = zod.object({
  // App
  NODE_ENV: zod.enum(['development', 'production', 'test']).default('development'),
  CORS_ORIGINS: zod.string().optional().default('*'),
  CORS_METHODS: zod.string().optional().default('GET,HEAD,PUT,PATCH,POST,DELETE'),
  CORS_ALLOWED_HEADERS: zod.string().optional().default('Content-Type,Authorization'),

  PORT: zod.coerce.number().default(3000),

  // Database
  DB_USERNAME: zod.string().min(1),
  DB_PASSWORD: zod.string().min(1),
  DB_NAME: zod.string().min(1),
  DB_PORT: zod.coerce.number().default(5432),
  DATABASE_URL: zod.string().min(1),
});

export const env = envSchema.parse(process.env);
