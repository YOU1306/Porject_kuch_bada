import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { enqueueJob } from '@/lib/qstash'
import { handleApiError } from '@/lib/api-error'

const waitlistSchema = z.object({
  firstName: z.string().min(1),
  email: z.string().email(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = waitlistSchema.parse(body)

    const entry = await prisma.waitlistEntry.create({
      data: { firstName: data.firstName, email: data.email },
    })

    // Offload to queue
    await enqueueJob('process', {
      type: 'WAITLIST',
      entryId: entry.id,
      data,
    })

    return NextResponse.json({ success: true, id: entry.id })
  } catch (error) {
    return handleApiError(error)
  }
}
