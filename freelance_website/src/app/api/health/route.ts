import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { redis } from '@/lib/redis'

export async function GET() {
  const status: Record<string, string> = {
    system: 'ok',
    database: 'checking',
    redis: redis ? 'checking' : 'disabled_locally',
    timestamp: new Date().toISOString()
  }

  try {
    // 1. Check DB
    await prisma.$queryRaw`SELECT 1`
    status.database = 'connected'

    // 2. Check Redis
    if (redis) {
      await redis.set('health_check', 'ok', { ex: 5 })
      const val = await redis.get('health_check')
      if (val === 'ok') {
        status.redis = 'connected'
      } else {
        status.redis = 'error'
        status.system = 'degraded'
      }
    }
  } catch (err: any) {
    console.error('Health check failed:', err)
    
    if (err.message?.includes('Prisma') || err.message?.includes('database')) {
      status.database = 'error'
    }
    status.system = 'down'
    status.error = err.message
    
    return NextResponse.json(status, { status: 503 })
  }

  return NextResponse.json(status, { status: 200 })
}
