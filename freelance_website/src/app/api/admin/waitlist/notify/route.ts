import { prisma } from '@/lib/prisma'
import { sendEmail } from '@/lib/email'

export async function POST() {
  try {
    const entries = await prisma.waitlistEntry.findMany({ where: { notified: false } })

    for (const entry of entries) {
      await sendEmail({
        to: entry.email,
        subject: "We're Open! — Penrith Exercise Physiology Kingswood",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
            <h1 style="color: #1B4F72;">Great news, ${entry.firstName}!</h1>
            <p>Our Kingswood clinic at Nepean Health Hub is now OPEN! As a waitlist member, you get priority booking and an exclusive opening discount.</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://penrithexercisephysiology.com.au/book" style="background: #1B4F72; color: white; padding: 12px 32px; text-decoration: none; border-radius: 50px; font-weight: bold;">Book Now</a>
            </div>
            <p style="color: #6B7C8F; font-size: 14px;">Nepean Health Hub, Level 3, Suite 5, Cnr Parker St & Barber Avenue, Kingswood NSW 2747</p>
          </div>
        `,
      })

      await prisma.waitlistEntry.update({
        where: { id: entry.id },
        data: { notified: true },
      })
    }

    return Response.json({ success: true, notified: entries.length })
  } catch (error) {
    console.error('Waitlist notify error:', error)
    return Response.json({ error: 'Failed to send notifications' }, { status: 500 })
  }
}
