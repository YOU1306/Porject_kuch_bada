import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { handleApiError } from '@/lib/api-error'
import { verifyCronAuth } from '@/lib/cron-auth'
import { logger } from '@/lib/logger'

export async function GET(request: NextRequest) {
  // Verify cron authentication - requires CRON_SECRET env var
  if (!verifyCronAuth(request)) {
    logger.warn({ 
      context: 'cron_maintenance', 
      error: 'Unauthorized cron access attempt',
      ip: request.headers.get('x-forwarded-for') || 'unknown'
    })
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  try {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    // Delete email logs older than 30 days
    const deletedLogs = await prisma.emailLog.deleteMany({
      where: {
        sentAt: {
          lt: thirtyDaysAgo
        }
      }
    })

    logger.info({
      context: 'cron_maintenance',
      message: `Maintenance job completed. Cleaned up ${deletedLogs.count} old email logs.`,
      deletedCount: deletedLogs.count
    })

    return NextResponse.json({
      success: true,
      cleanedUpLogs: deletedLogs.count
    })
  } catch (error) {
    logger.error({ err: error, context: 'cron_maintenance' })
    return handleApiError(error)
  }
}
