import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail, getAbandonedFollowupEmail } from '@/lib/email';
import { verifyCronAuth } from '@/lib/cron-auth';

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
        await sendEmail({
          to: 'moitraaryak@gmail.com',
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
  } catch (error: any) {
    console.error('Error processing followups:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
