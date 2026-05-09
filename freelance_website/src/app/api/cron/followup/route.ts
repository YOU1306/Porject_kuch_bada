// MODIFIED FOR BOOKING/FORM FIX - Fixed hardcoded email
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail, getAbandonedFollowupEmail } from '@/lib/email';
import { verifyCronAuth } from '@/lib/cron-auth';
import { adminConfig } from '@/lib/config';

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const now = new Date();
    
    // Find leads where status is "new" and older than 4 hours, and hasn't been followed up
    const leads = await prisma.lead.findMany({
      where: {
        status: 'new',
        followUpSent: false,
      },
    });

    for (const lead of leads) {
      const diffHrs = (now.getTime() - lead.createdAt.getTime()) / (1000 * 60 * 60);

      if (diffHrs >= 4) {
        // 1. Send Follow up to patient
        const followupParams = getAbandonedFollowupEmail(lead.firstName, lead.service || undefined);
        await sendEmail({
          to: lead.email,
          subject: followupParams.subject,
          html: followupParams.html,
        });

        // 2. Alert Clinic
        // MODIFIED FOR BOOKING/FORM FIX - Use adminConfig instead of hardcoded email
        await sendEmail({
          to: adminConfig.adminEmail(),
          subject: `⚠️ Lead not contacted — ${lead.firstName} ${lead.lastName} — ${lead.service || 'General'} — 4 hrs ago`,
          html: `Please manually follow up with ${lead.firstName} at ${lead.phone || lead.email}.`,
        });

        // 3. Mark as followed up
        await prisma.lead.update({
          where: { id: lead.id },
          data: { 
            followUpSent: true,
            followUpSentAt: now 
          },
        });
      }
    }

    return NextResponse.json({ success: true, message: 'Followups processed' });
  } catch (error: unknown) {
    // MODIFIED FOR BOOKING/FORM FIX - Better error handling
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error processing followups:', error);
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
