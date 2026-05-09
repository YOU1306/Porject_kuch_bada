import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const entries = await prisma.waitlistEntry.findMany({ orderBy: { createdAt: 'desc' } })
    return Response.json({ entries })
  } catch {
    return Response.json({ entries: [] })
  }
}
