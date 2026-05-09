import { NextRequest, NextResponse } from 'next/server'
import { verifySignatureAppRouter } from '@upstash/qstash/nextjs'
import { getLeadConfirmationEmail, getClinicNotificationEmail, getWaitlistWelcomeEmail, sendEmail } from '@/lib/email'
import { prisma } from '@/lib/prisma'
import { adminConfig } from '@/lib/config'
import { logger } from '@/lib/logger'

async function handler(request: NextRequest) {
  try {
    const body = await request.json()
    const { type, leadId, leadData, entryId, data } = body

    if (type === 'LEAD') {
      // 1. Send confirmation to Patient
      const confirmation = getLeadConfirmationEmail(leadData.firstName)
      await sendEmail({ to: leadData.email, ...confirmation })

      // 2. Send notification to Clinic
      const notification = getClinicNotificationEmail(leadData)
      const adminEmail = adminConfig.adminEmail()
      await sendEmail({ to: adminEmail, ...notification })

      // 3. Log emails
      await prisma.emailLog.createMany({
        data: [
          { leadId: leadId, type: 'welcome', to: leadData.email, subject: confirmation.subject },
          { leadId: leadId, type: 'clinic_notification', to: adminEmail, subject: notification.subject },
        ],
      })
      logger.info({ context: 'job_process', message: `Finished LEAD processing for ${leadId}` })
    } 
    
    else if (type === 'WAITLIST') {
      // Send welcome
      const welcome = getWaitlistWelcomeEmail(data.firstName)
      await sendEmail({ to: data.email, ...welcome })

      await prisma.emailLog.create({
        data: { type: 'waitlist_welcome', to: data.email, subject: welcome.subject },
      })
      logger.info({ context: 'job_process', message: `Finished WAITLIST processing for ${entryId}` })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    logger.error({ err: error, context: 'job_process', message: 'Job processing failed' })
    // Return 500 so Qstash queues and retries
    return NextResponse.json({ error: 'Job failed' }, { status: 500 })
  }
}

// In production verifySignatureAppRouter ensures requests came genuinely from QStash.
// If Qstash is not configured for local dev we bypass it.
export const POST = process.env.QSTASH_TOKEN ? verifySignatureAppRouter(handler) : handler
