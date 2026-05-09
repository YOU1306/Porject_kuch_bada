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
    // Leads that are "booked" with appointment dates.
    const leads = await prisma.lead.findMany({
      where: {
        status: 'booked',
        appointmentDate: { not: null },
      },
    });

    for (const lead of leads) {
      if (!lead.appointmentDate || !lead.phone) continue;

      const apptDate = new Date(lead.appointmentDate);
      const diffHrs = (apptDate.getTime() - now.getTime()) / (1000 * 60 * 60);

      const timeStr = lead.appointmentTime || apptDate.toLocaleTimeString();

      // 48-hour reminder
      if (diffHrs > 24 && diffHrs <= 48 && !lead.reminder48Sent) {
        const msg = `Hi ${lead.firstName}, reminder: your appointment at Penrith Exercise Physiology is in 2 days at ${timeStr}. 📍 111 Andrews Rd, Cranebrook. Reply STOP to unsubscribe or email moitraaryak@gmail.com to reschedule.`;
        
        await sendSms({ to: lead.phone, message: msg });
        
        await prisma.lead.update({
          where: { id: lead.id },
          data: { reminder48Sent: true },
        });
      }

      // 2-hour reminder
      if (diffHrs > 0 && diffHrs <= 2 && !lead.reminder2Sent) {
        const msg = `Hi ${lead.firstName}, your Exercise Physiology appointment is in 2 hours at ${timeStr}. 📍 111 Andrews Rd, Cranebrook (inside SnapFitness). See you soon! — Penrith EP Team`;
        
        await sendSms({ to: lead.phone, message: msg });
        
        await prisma.lead.update({
          where: { id: lead.id },
          data: { reminder2Sent: true },
        });
      }
    }

    return NextResponse.json({ success: true, message: 'Reminders processed' });
  } catch (error: any) {
    console.error('Error processing reminders:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
