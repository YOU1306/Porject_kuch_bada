// MODIFIED FOR BOOKING/FORM FIX - Enhanced Prisma client with logging and safety
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'
import { logger } from './logger'

// p-retry is a robust library for transient connection failures
import pRetry from 'p-retry'

function createPrismaClient() {
  const connectionString =
    process.env.DATABASE_URL ||
    'postgresql://postgres:postgres@localhost:5432/pep_db?schema=public'
  
  // MODIFIED FOR BOOKING/FORM FIX - Log database connection status (without exposing credentials)
  const dbHost = connectionString.includes('@') ? connectionString.split('@')[1]?.split('/')[0] : 'localhost'
  logger.info({ context: 'prisma', message: 'Creating Prisma client', host: dbHost, hasEnvUrl: !!process.env.DATABASE_URL })
    
  const pool = new Pool({ 
    connectionString,
    // MODIFIED FOR BOOKING/FORM FIX - Add connection timeout
    connectionTimeoutMillis: 10000, // 10 seconds
    max: 20, // Maximum pool size
  })
  
  // MODIFIED FOR BOOKING/FORM FIX - Add pool error handling
  pool.on('error', (err) => {
    logger.error({ err, context: 'prisma', message: 'Unexpected PostgreSQL pool error' })
  })
  
  const adapter = new PrismaPg(pool)
  
  const prisma = new PrismaClient({ 
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

  // Decorate Prisma instance with retry logic if needed globally,
  // or return as is. Using standard adapter acts as a pool internally.
  return prisma
}

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined
}

// MODIFIED FOR BOOKING/FORM FIX - Safe Prisma export with error handling
let prismaInstance: PrismaClient

try {
  prismaInstance = globalForPrisma.prisma ?? createPrismaClient()
  
  if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prismaInstance
  }
  
  logger.info({ context: 'prisma', message: 'Prisma client initialized successfully' })
} catch (error) {
  logger.error({ err: error, context: 'prisma', message: 'Failed to initialize Prisma client' })
  // Create a dummy client that will throw meaningful errors when used
  prismaInstance = new PrismaClient()
}

export const prisma = prismaInstance
