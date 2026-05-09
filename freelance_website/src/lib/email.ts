import { prisma } from './prisma'
import { siteConfig, emailConfig, adminConfig } from './config'
import { logger } from './logger'

export async function sendEmail({
  to,
  subject,
  html,
}: {
  to: string
  subject: string
  html: string
}) {
  const apiKey = process.env.RESEND_API_KEY

  try {
    // 1. Check Global Test Mode Constraints
    let isTestModeActive = emailConfig.isTestMode()

    // Verify DB override if available
    try {
      const settings = await prisma.siteSetting.findFirst()
      if (settings?.testMode !== undefined) {
        isTestModeActive = settings.testMode
      }
    } catch (dbError) {
      logger.warn({ 
        context: 'email_send', 
        message: 'Could not contact DB for SiteSetting testMode override.', 
        error: dbError 
      })
    }

    let finalTo = to
    let finalSubject = subject
    let finalHtml = html

    if (isTestModeActive) {
      logger.info({ context: 'email_send', message: 'TEST MODE ACTIVE - Routing Email to admin' })
      finalTo = adminConfig.adminEmail()
      finalSubject = `[TEST MODE] ${subject}`
      finalHtml = `<div style="background:#ffeb3b;padding:10px;margin-bottom:20px;font-weight:bold;">
        [TEST MODE] Intended recipient: ${to}
      </div>` + html
    }

    if (!apiKey) {
      logger.info({ 
        context: 'email_send', 
        message: `[EMAIL STUB] To: ${finalTo}, Subject: ${finalSubject}` 
      })
      return { success: true, stub: true, isTestMode: isTestModeActive, finalTo }
    }

    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)
    const data = await resend.emails.send({
      from: `${emailConfig.fromName} <${emailConfig.fromEmail()}>`,
      to: finalTo,
      subject: finalSubject,
      html: finalHtml,
      replyTo: emailConfig.replyTo,
    })
    
    logger.info({ 
      context: 'email_send', 
      message: 'Email sent successfully',
      to: finalTo,
      subject: finalSubject 
    })
    
    return { success: true, data, isTestMode: isTestModeActive, finalTo }
  } catch (error) {
    logger.error({ err: error, context: 'email_send' })
    return { success: false, error }
  }
}

export function getLeadConfirmationEmail(firstName: string, serviceSelected?: string) {
  const serviceText = serviceSelected ? ` for ${serviceSelected}` : ''
  return {
    subject: "We've received your enquiry — Penrith Exercise Physiology",
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Hi ${firstName},</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">Thanks for reaching out to Penrith Exercise Physiology! We've received your enquiry${serviceText}.</p>
        <p style="color: #0D1B2A; line-height: 1.6;"><strong>What happens next:</strong> We'll call you within 2 business hours to confirm your appointment time.</p>
        <div style="background: #F8FBFF; border-left: 4px solid #2ECC71; padding: 16px; margin: 20px 0; border-radius: 4px;">
          <p style="margin: 0; color: #0D1B2A;"><strong>🎉 Opening Special:</strong> Don't forget — you're eligible for 20% off your initial consultation!</p>
        </div>
        <p style="color: #6B7C8F; font-size: 14px; margin-top: 30px; border-top: 1px solid #e5e7eb; padding-top: 20px;">
          Penrith Exercise Physiology<br/>
          <a href="https://maps.google.com/?q=111+Andrews+Rd,+Cranebrook+NSW+2749" style="color: #1B4F72;">111 Andrews Rd (inside SnapFitness), Cranebrook NSW 2749</a><br/><br/>
          <strong>Phone:</strong> 7827160351<br/>
          <strong>Email:</strong> <a href="mailto:moitraaryak@gmail.com" style="color: #1B4F72;">moitraaryak@gmail.com</a>
        </p>
        <p style="font-size: 12px; color: #aaa;">To unsubscribe, click <a href="#">here</a>.</p>
      </div>
    `,
  }
}

export function getClinicNotificationEmail(lead: {
  firstName: string
  lastName: string
  email: string
  phone?: string | null
  service?: string | null
  message?: string | null
}) {
  return {
    subject: `🔔 New Booking Request — ${lead.firstName} ${lead.lastName} — ${lead.service || 'General'}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>New Enquiry Received</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr><td style="padding: 8px; font-weight: bold;">Name:</td><td style="padding: 8px;">${lead.firstName} ${lead.lastName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${lead.email}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Phone:</td><td style="padding: 8px;">${lead.phone || 'N/A'}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Service:</td><td style="padding: 8px;">${lead.service || 'N/A'}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Message:</td><td style="padding: 8px;">${lead.message || 'N/A'}</td></tr>
        </table>
      </div>
    `,
  }
}

export function getWaitlistWelcomeEmail(firstName: string) {
  return {
    subject: "You're on the list! Kingswood clinic coming soon 🎉",
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Hi ${firstName},</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">You're officially on the exclusive waitlist for our new Kingswood clinic at Nepean Health Hub!</p>
        <p style="color: #0D1B2A; line-height: 1.6;">We'll send you a special offer code the moment we open.</p>
        <p style="color: #0D1B2A; line-height: 1.6;">In the meantime, our Cranebrook clinic is open now at 111 Andrews Rd. Book today and get <strong>20% off your initial consultation</strong> if you want to start sooner.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: 600;">Book at Cranebrook</a>
        </div>
      </div>
    `,
  }
}

export function getWaitlistOpeningEmail() {
  return {
    subject: "We're OPEN! Your exclusive 25% off waitlist offer — Penrith Exercise Physiology Kingswood",
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Great news!</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">Our Kingswood clinic is officially open! As a thank you for being on our exclusive waitlist, here is your 25% discount code for your initial consultation: <strong>KINGSWOOD25</strong></p>
        <p style="color: #0D1B2A; line-height: 1.6;"><em>Offer valid for 7 days for waitlist members only.</em></p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: 600;">Book Now</a>
        </div>
      </div>
    `,
  }
}

export function getAbandonedFollowupEmail(firstName: string, service?: string) {
  const serviceText = service ? ` about ${service}` : ''
  return {
    subject: "Still thinking about it? We saved your spot — Penrith Exercise Physiology",
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Hi ${firstName},</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">We noticed you reached out${serviceText} earlier.</p>
        <p style="color: #0D1B2A; line-height: 1.6;">We just wanted to check in — have you had a chance to speak with our team yet?</p>
        <p style="color: #0D1B2A; line-height: 1.6;">Your <strong>20% opening special</strong> is still available. Don't miss out — spots are limited!</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: 600;">Book Now</a>
        </div>
        <p style="color: #0D1B2A; line-height: 1.6;">Or reply to this email with any questions — we respond within the hour during business hours.</p>
      </div>`
  }
}

interface WeeklyStats {
  newEnquiries: number
  appointmentsBooked: number
  waitlistTotal: number
  spotsRemaining: number
  reviewsSent: number
  topService: string | null
}

export function getAdminWeeklyDigestEmail(stats: WeeklyStats) {
  return {
    subject: "📊 Weekly Report — Penrith Exercise Physiology",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Weekly Dashboard</h2>
        <ul>
          <li>New enquiries this week: ${stats.newEnquiries}</li>
          <li>Appointments booked: ${stats.appointmentsBooked}</li>
          <li>Kingswood waitlist total: ${stats.waitlistTotal}</li>
          <li>Offer spots remaining: ${stats.spotsRemaining}</li>
          <li>Google review requests sent: ${stats.reviewsSent}</li>
          <li>Top service requested: ${stats.topService || 'N/A'}</li>
        </ul>
        <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin">View full dashboard</a></p>
      </div>`
  }
}

export function getNurtureDay7Email() {
  return {
    subject: "What actually happens at your first Exercise Physiology session?",
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Curious about your first visit?</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">During your initial consultation, we focus on understanding your history, evaluating your movement, and building a personalized plan. No intimidating workouts right away—just clarity on exactly how to reach your goals safely.</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: 600;">Book and claim your 20% off</a>
        </div>
      </div>`
  }
}

export function getNurtureDay14Email(service?: string) {
  const customServiceSpan = service ? ` recovered from ${service} issues` : ` recovered quickly`
  return {
    subject: `John${customServiceSpan} — here's how`,
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Real results from locals</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">"Before seeing the team at Penrith EP, I struggled every day. Within 6 weeks of structured physiology management, my discomfort reduced by 80%. I finally have my life back."</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: 600;">Start your recovery</a>
        </div>
      </div>`
  }
}

export function getNurtureDay21Email() {
  return {
    subject: "Last chance — your 20% off spot is about to expire",
    html: `
      <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        <h2 style="color: #0D1B2A; font-size: 20px;">Final Notice</h2>
        <p style="color: #0D1B2A; line-height: 1.6;">We only hold our opening discount for 21 days from your first enquiry. Claim your spot before it expires soon!</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: 600;">Claim 20% Off Now</a>
        </div>
      </div>`
  }
}

