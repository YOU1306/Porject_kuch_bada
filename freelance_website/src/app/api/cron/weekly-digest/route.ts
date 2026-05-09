import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendEmail, getAdminWeeklyDigestEmail } from '@/lib/email';
import { verifyCronAuth } from '@/lib/cron-auth';
import { adminConfig } from '@/lib/config';
import { logger } from '@/lib/logger';

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    // Aggregating statistics
    const newEnquiries = await prisma.lead.count({
      where: { createdAt: { gte: oneWeekAgo } }
    });

    const appointmentsBooked = await prisma.lead.count({
      where: { 
        status: 'booked',
        appointmentDate: { gte: oneWeekAgo } // or something equivalent
      }
    });

    const waitlistTotal = await prisma.waitlistEntry.count();
    
    const settings = await prisma.siteSetting.findFirst();
    const spotsRemaining = settings?.spotsRemaining || 0;

    const reviewsSent = await prisma.lead.count({
      where: { 
        reviewRequestSent: true,
        reviewRequestSentAt: { gte: oneWeekAgo }
      }
    });

    // Top service grouping (approx via string, prisma aggregate doesn't do groupby easily without a lot)
    const services = await prisma.lead.groupBy({
      by: ['service'],
      _count: {
        service: true,
      },
      orderBy: {
        _count: {
          service: 'desc',
        },
      },
      take: 1,
    });
    const topService = services.length > 0 ? services[0].service : 'N/A';

    const stats = {
      newEnquiries,
      appointmentsBooked,
      waitlistTotal,
      spotsRemaining,
      reviewsSent,
      topService
    };

    const digest = getAdminWeeklyDigestEmail(stats);
    
    await sendEmail({
      to: adminConfig.adminEmail(),
      subject: digest.subject,
      html: digest.html,
    });

    logger.info({ context: 'weekly_digest', message: 'Weekly digest sent successfully' });

    return NextResponse.json({ success: true, message: 'Weekly digest sent' });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    logger.error({ err: error, context: 'weekly_digest', message });
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
