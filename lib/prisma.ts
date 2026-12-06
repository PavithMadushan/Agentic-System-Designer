// Prisma 8 owns the generated contract runtime in this repository. This import
// keeps the requested Prisma Client construction API available until the
// legacy client generator is removed from the dependency tree.
import { PrismaClient } from '@prisma/client/scripts/default-index.js';
import { PrismaPg } from '@prisma/adapter-pg';

const databaseUrl = process.env['DATABASE_URL'];

if (!databaseUrl) {
  throw new Error('DATABASE_URL must be configured before creating the Prisma client.');
}

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function createPrismaClient(url: string): PrismaClient {
  if (url.startsWith('prisma+postgres://')) {
    return new PrismaClient({ accelerateUrl: url });
  }

  return new PrismaClient({
    adapter: new PrismaPg({ connectionString: url }),
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient(databaseUrl);

if (process.env['NODE_ENV'] !== 'production') {
  globalForPrisma.prisma = prisma;
}

export default prisma;
