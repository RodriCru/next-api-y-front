import { PrismaClient } from '../generated/prisma'
import { PrismaPg } from '@prisma/adapter-pg'

const prismaClientSingleton = () => {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton>;
} & typeof global;

// Use an existing global instance or instantiate a new one
const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

// If not in production, save the instance to global variables to survive live-reloading
if (process.env.NODE_ENV !== 'production') {
  globalThis.prismaGlobal = prisma;
}
