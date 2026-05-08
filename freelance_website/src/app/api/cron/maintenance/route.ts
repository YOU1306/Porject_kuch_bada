import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { handleApiError } from '@/lib/api-error'

export async function GET(request: NextRequest) {
  // Simple auth check to ensure only cron or admin can hit this (in prod)
  // For Vercel Cron, check auth header or run behind QStash signature
  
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

    console.log(`[CRON] Maintenance job completed. Cleaned up ${deletedLogs.count} old email logs.`)

    return NextResponse.json({
      success: true,
      cleanedUpLogs: deletedLogs.count
    })
  } catch (error) {
    return handleApiError(error)
  }
}
