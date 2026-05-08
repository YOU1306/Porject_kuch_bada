import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendSms } from '@/lib/sms';
import { verifyCronAuth } from '@/lib/cron-auth';

export async function GET(request: NextRequest) {
  if (!verifyCronAuth(request)) {
    return new NextResponse('Unauthorized', { status: 401 });
  }

  try {
    const now = new Date();
    
    // Find leads where appointment was yesterday roughly (18-26 hours ago)
    const leads = await prisma.lead.findMany({
      where: {
        status: 'booked',
        appointmentDate: { not: null },
        reviewRequestSent: false,
      },
    });

    for (const lead of leads) {
      if (!lead.appointmentDate || !lead.phone) continue;

      const apptDate = new Date(lead.appointmentDate);
      const diffHrs = (now.getTime() - apptDate.getTime()) / (1000 * 60 * 60);

      // Appt was between 18 and 26 hours ago
      if (diffHrs >= 18 && diffHrs <= 26) {
        const placeId = process.env.GOOGLE_PLACE_ID || 'ChIJR_XXXXXXX'; // fallback ID
        const googleUrl = `https://search.google.com/local/writereview?placeid=${placeId}`;
        const msg = `Hi ${lead.firstName}, we hope your session at Penrith Exercise Physiology went well! We'd love your feedback — it takes 30 seconds and helps other locals find us 😊 ${googleUrl} — Reply STOP to opt out.`;
        
        await sendSms({ to: lead.phone, message: msg });
        
        await prisma.lead.update({
          where: { id: lead.id },
          data: { 
            reviewRequestSent: true,
            reviewRequestSentAt: now 
          },
        });
      }
    }

    return NextResponse.json({ success: true, message: 'Review requests processed' });
  } catch (error: any) {
    console.error('Error processing reviews:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
