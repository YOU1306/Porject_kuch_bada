import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail, getNurtureDay7Email, getNurtureDay14Email, getNurtureDay21Email } from '@/lib/email';
import { verifyCronAuth } from '@/lib/cron-auth';

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const now = new Date();
    
    // We only nurture leads that are "new" (or "contacted" but we don't have that explicitly, so avoiding "booked").
    const leads = await prisma.lead.findMany({
      where: {
        status: { not: 'booked' },
      },
    });

    for (const lead of leads) {
      const diffDays = Math.floor((now.getTime() - lead.createdAt.getTime()) / (1000 * 60 * 60 * 24));

      // Day 7
      if (diffDays >= 7 && diffDays < 14 && !lead.nurture7Sent) {
        const mail = getNurtureDay7Email();
        await sendEmail({ to: lead.email, subject: mail.subject, html: mail.html });
        await prisma.lead.update({ where: { id: lead.id }, data: { nurture7Sent: true } });
      }
      
      // Day 14
      if (diffDays >= 14 && diffDays < 21 && !lead.nurture14Sent) {
        const mail = getNurtureDay14Email(lead.service || undefined);
        await sendEmail({ to: lead.email, subject: mail.subject, html: mail.html });
        await prisma.lead.update({ where: { id: lead.id }, data: { nurture14Sent: true } });
      }

      // Day 21
      if (diffDays >= 21 && !lead.nurture21Sent) {
        const mail = getNurtureDay21Email();
        await sendEmail({ to: lead.email, subject: mail.subject, html: mail.html });
        await prisma.lead.update({ where: { id: lead.id }, data: { nurture21Sent: true } });
      }
    }

    return NextResponse.json({ success: true, message: 'Nurture sequence processed' });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error processing nurture sequences:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
