import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } })
    return Response.json({ leads })
  } catch {
    return Response.json({ leads: [] })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { id, status } = await request.json()
    await prisma.lead.update({ where: { id }, data: { status } })
    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Failed to update' }, { status: 500 })
  }
}
