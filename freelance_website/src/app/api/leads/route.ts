import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { enqueueJob } from '@/lib/qstash'
import { handleApiError } from '@/lib/api-error'

const leadSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  service: z.string().optional(),
  location: z.string().optional(),
  timePreference: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = leadSchema.parse(body)

    const lead = await prisma.lead.create({ data })

    // Offload email sending to background job to return fast API response
    await enqueueJob('process', {
      type: 'LEAD',
      leadId: lead.id,
      leadData: data,
    })

    return NextResponse.json({ success: true, id: lead.id })
  } catch (error) {
    return handleApiError(error)
  }
}
