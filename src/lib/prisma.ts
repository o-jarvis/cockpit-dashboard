// Database client using Prisma
import {PrismaClient} from '@prisma/client';

// Create Prisma client
export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: 'file:./dev.db',
    },
  },
});

// Extension for user queries
export const extendedPrisma = prisma.$extends({
  query: {
    user: {
      findFirstByEmail({ car, args }) {
        return car.findFirst({
          ...args,
          where: {
            ...args.where,
            email: args.where?.email,
          },
        });
      },
    },
  },
});
