import { PrismaPg } from '@prisma/adapter-pg';
import { env } from 'src/env';

import { PrismaClient } from './generated/client';

const connectionString = env.DATABASE_URL;
const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });
