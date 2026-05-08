import { NextRequest } from 'next/server';

export function verifyCronAuth(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET;
  
  if (!cronSecret) {
    console.warn('CRON_SECRET is not set in environment variables');
    return false;
  }
  
  return authHeader === `Bearer ${cronSecret}`;
}
