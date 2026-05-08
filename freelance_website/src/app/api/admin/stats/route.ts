import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

    const [totalLeads, newThisWeek, waitlistCount] = await Promise.all([
      prisma.lead.count(),
      prisma.lead.count({ where: { createdAt: { gte: weekAgo } } }),
      prisma.waitlistEntry.count(),
    ])

    return Response.json({
      totalLeads,
      newThisWeek,
      waitlistCount,
      spotsRemaining: 20,
    })
  } catch {
    return Response.json({ totalLeads: 0, newThisWeek: 0, waitlistCount: 0, spotsRemaining: 20 })
  }
}
