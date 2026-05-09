import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail, getWaitlistOpeningEmail } from '@/lib/email';

export async function POST(request: NextRequest) {
  // Normally add admin auth checking here.
  
  try {
    const entries = await prisma.waitlistEntry.findMany({
      where: { notified: false },
    });

    if (entries.length === 0) {
      return NextResponse.json({ success: true, message: 'No unnotified entries found.' });
    }

    // Check Test Mode
    let isTestModeActive = process.env.TEST_MODE === 'true';
    try {
      const settings = await prisma.siteSetting.findFirst();
      if (settings?.testMode !== undefined) {
        isTestModeActive = settings.testMode;
      }
    } catch (dbError) {
      console.warn('DB error reading site settings', dbError);
    }

    const mail = getWaitlistOpeningEmail();

    if (isTestModeActive) {
      // BULK EMAIL SAFETY OVERRIDE
      console.log(`[TEST MODE] Blocked bulk dispatch of ${entries.length} emails.`);
      await sendEmail({
        to: 'moitraaryak@gmail.com',
        subject: '[TEST MODE] Bulk Waitlist Simulation',
        html: `<p><strong>Bulk email simulation — total recipients: ${entries.length}</strong></p>
               <hr/>
               ${mail.html}`,
      });
      return NextResponse.json({ success: true, message: `Test mode active. Simulated send to ${entries.length} users.` });
    }

    // Actual dispatch
    for (const entry of entries) {
      await sendEmail({
        to: entry.email,
        subject: mail.subject,
        html: mail.html
      });
      
      await prisma.waitlistEntry.update({
        where: { id: entry.id },
        data: { notified: true }
      });
    }

    return NextResponse.json({ success: true, message: `Notified ${entries.length} waitlist entries.` });

  } catch (error: any) {
    console.error('Waitlist notify error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
