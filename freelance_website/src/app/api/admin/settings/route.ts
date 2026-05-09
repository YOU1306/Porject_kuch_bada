import { NextRequest } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    let settings = await prisma.siteSetting.findFirst()
    if (!settings) {
      settings = await prisma.siteSetting.create({
        data: {
          spotsRemaining: 20,
          offerExpiryDate: process.env.NEXT_PUBLIC_OFFER_EXPIRY_DATE || '2026-06-17T23:59:59',
          phoneNumber: '7827160351',
          showCountdown: true,
          testMode: true,
        }
      })
    }
    return Response.json(settings)
  } catch {
    return Response.json({
      spotsRemaining: 20,
      offerExpiryDate: process.env.NEXT_PUBLIC_OFFER_EXPIRY_DATE || '2026-06-17T23:59:59',
      phoneNumber: '7827160351',
      showCountdown: true,
      testMode: true,
    })
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const settings = await prisma.siteSetting.findFirst()
    if (settings) {
      await prisma.siteSetting.update({
        where: { id: settings.id },
        data: {
          spotsRemaining: data.spotsRemaining,
          offerExpiryDate: data.offerExpiryDate,
          phoneNumber: data.phoneNumber,
          showCountdown: data.showCountdown,
          testMode: data.testMode
        }
      })
    } else {
      await prisma.siteSetting.create({
        data: {
          spotsRemaining: data.spotsRemaining ?? 20,
          offerExpiryDate: data.offerExpiryDate ?? '2026-06-17T23:59:59',
          phoneNumber: data.phoneNumber ?? '7827160351',
          showCountdown: data.showCountdown ?? true,
          testMode: data.testMode ?? true,
        }
      })
    }
    return Response.json({ success: true })
  } catch (err) {
    console.error(err)
    return Response.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}

