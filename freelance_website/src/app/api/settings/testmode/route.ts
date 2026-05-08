import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    let isTestModeActive = process.env.TEST_MODE === 'true';
    const settings = await prisma.siteSetting.findFirst();
    if (settings?.testMode !== undefined) {
      isTestModeActive = settings.testMode;
    }
    return NextResponse.json({ isTestMode: isTestModeActive });
  } catch (err) {
    return NextResponse.json({ isTestMode: process.env.TEST_MODE === 'true' });
  }
}
