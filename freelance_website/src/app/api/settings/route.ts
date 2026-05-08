import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { fetchWithCache } from '@/lib/redis'

export async function GET() {
  try {
    // Wrap database query in cache (ttl: 5 min = 300 seconds)
    const settings = await fetchWithCache('site_settings', async () => {
      let dbSettings = await prisma.siteSetting.findFirst()
      
      // If none exist, return defaults
      if (!dbSettings) {
        return {
          offerExpiryDate: process.env.NEXT_PUBLIC_OFFER_EXPIRY_DATE || '2026-06-17T23:59:59',
          spotsRemaining: 20,
          phoneNumber: '7827160351',
          showCountdown: true,
        }
      }
      return dbSettings
    }, 300)

    // Add Edge caching headers
    return NextResponse.json(settings, {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
      },
    })
  } catch (error) {
    console.error('API Settings Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch settings' },
      { status: 500 }
    )
  }
}
