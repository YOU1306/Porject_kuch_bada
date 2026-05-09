import { NextRequest } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'

const testimonialSchema = z.object({
  patientName: z.string().min(1),
  condition: z.string().min(1),
  quote: z.string().min(10),
  rating: z.number().min(1).max(5).default(5),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = testimonialSchema.parse(body)

    const testimonial = await prisma.testimonial.create({
      data: { ...data, approved: false },
    })

    return Response.json({ success: true, id: testimonial.id })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json({ error: 'Invalid data', details: error.issues }, { status: 400 })
    }
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
