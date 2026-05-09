import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { enqueueJob } from '@/lib/qstash'
import { handleApiError, ApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'

// MODIFIED FOR BOOKING/FORM FIX - Added countryCode to schema
const leadSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  countryCode: z.enum(['AU', 'IN', 'US']).optional(), // Country code from phone selector
  service: z.string().optional(),
  location: z.string().optional(),
  timePreference: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
  website: z.string().optional(), // Honeypot field
  consent: z.boolean().refine((val) => val === true, {
    message: 'Consent is required',
  }),
})

// Check for duplicate enquiries in the last 24 hours
async function checkDuplicateEnquiry(email: string, phone?: string): Promise<boolean> {
  const oneDayAgo = new Date()
  oneDayAgo.setDate(oneDayAgo.getDate() - 1)
  
  const existingLead = await prisma.lead.findFirst({
    where: {
      AND: [
        { createdAt: { gte: oneDayAgo } },
        {
          OR: [
            { email: { equals: email, mode: 'insensitive' } },
            ...(phone ? [{ phone: { equals: phone, mode: 'insensitive' } }] : []),
          ],
        },
      ],
    },
  })
  
  return !!existingLead
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = leadSchema.parse(body)
    
    // Honeypot check - bots often fill hidden fields
    if (data.website && data.website.trim().length > 0) {
      logger.warn({ 
        context: 'leads_api', 
        message: 'Honeypot triggered - likely bot submission',
        email: data.email 
      })
      // Silently reject without revealing it was detected
      return NextResponse.json({ success: true, id: 'filtered' })
    }

    // Check for duplicate enquiries
    const isDuplicate = await checkDuplicateEnquiry(data.email, data.phone || undefined)
    if (isDuplicate) {
      logger.info({ 
        context: 'leads_api', 
        message: 'Duplicate enquiry detected',
        email: data.email 
      })
      throw new ApiError(409, 'Duplicate enquiry', { 
        error: 'Duplicate enquiry',
        message: 'You have already submitted an enquiry recently. We will be in touch soon.' 
      })
    }

    // MODIFIED FOR BOOKING/FORM FIX - Log country code for analytics, store phone with country
    const lead = await prisma.lead.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone, // Already normalized to E.164 format in BookingForm
        service: data.service,
        location: data.location,
        timePreference: data.timePreference,
        source: data.source,
        message: data.message,
      },
    })
    
    logger.debug({ 
      context: 'leads_api', 
      message: 'Lead data received',
      countryCode: data.countryCode,
      phone: data.phone?.substring(0, 6) + '...' // Partial phone for logging
    })

    // Offload email sending to background job for fast API response
    await enqueueJob('process', {
      type: 'LEAD',
      leadId: lead.id,
      leadData: {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        service: data.service,
        message: data.message,
      },
    })

    logger.info({ 
      context: 'leads_api', 
      message: 'Lead created successfully',
      leadId: lead.id,
      email: data.email 
    })

    return NextResponse.json({ success: true, id: lead.id })
  } catch (error) {
    // MODIFIED FOR BOOKING/FORM FIX - Better error logging
    if (error instanceof z.ZodError) {
      logger.error({ 
        context: 'leads_api', 
        message: 'Validation error',
        issues: error.issues 
      })
      return NextResponse.json({ 
        success: false, 
        error: 'Validation error',
        details: error.issues 
      }, { status: 400 })
    }
    logger.error({ err: error, context: 'leads_api' })
    return handleApiError(error)
  }
}
