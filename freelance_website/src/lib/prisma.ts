import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

// p-retry is a robust library for transient connection failures
import pRetry from 'p-retry'

function createPrismaClient() {
  const connectionString =
    process.env.DATABASE_URL ||
    'postgresql://postgres:postgres@localhost:5432/pep_db?schema=public'
    
  const pool = new Pool({ connectionString })
  const adapter = new PrismaPg(pool)
  
  const prisma = new PrismaClient({ adapter })

  // Decorate Prisma instance with retry logic if needed globally,
  // or return as is. Using standard adapter acts as a pool internally.
  return prisma
}

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
