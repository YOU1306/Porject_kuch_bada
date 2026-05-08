import { NextRequest, NextResponse } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import { jwtVerify } from 'jose'

// Initialize Upstash Redis for Edge (Middleware must use Edge-compatible clients)
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN
const redisUrl = process.env.UPSTASH_REDIS_REST_URL

let ratelimits: Record<string, Ratelimit> | null = null

if (redisUrl && redisToken) {
  const redis = new Redis({
    url: redisUrl,
    token: redisToken,
  })

  // Define varied rate limits
  ratelimits = {
    leads: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, '1 m') }),
    waitlist: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(3, '1 m') }),
    aiChat: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(10, '1 m') }),
    admin: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(20, '1 m') }),
    generic: new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(60, '1 m') }),
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const ip = request.headers.get('x-forwarded-for') || '127.0.0.1'
  
  // 1. ADD SECURITY HEADERS & REQUEST ID
  const response = NextResponse.next()
  const requestId = crypto.randomUUID()
  response.headers.set('X-Request-ID', requestId)
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')

  // Log incoming request method, route, and ID
  // Note: Measuring latency strictly in Next.js middleware is complex due to the Edge runtime streams, 
  // so we log the initiation event here.
  console.log(JSON.stringify({
    level: 'INFO',
    time: new Date().toISOString(),
    type: 'request',
    method: request.method,
    url: request.nextUrl.pathname,
    ip,
    requestId
  }))

  // 2. BOT PROTECTION
  const userAgent = request.headers.get('user-agent') || ''
  if (userAgent.includes('curl') || userAgent.includes('python-requests')) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  // 3. RATE LIMITING
  if (ratelimits && pathname.startsWith('/api/')) {
    let limiter = ratelimits.generic
    if (pathname.startsWith('/api/leads')) limiter = ratelimits.leads
    else if (pathname.startsWith('/api/waitlist')) limiter = ratelimits.waitlist
    else if (pathname.startsWith('/api/ai-chat')) limiter = ratelimits.aiChat
    else if (pathname.startsWith('/api/admin')) limiter = ratelimits.admin
    else if (pathname.startsWith('/api/auth')) limiter = ratelimits.admin

    const { success, limit, remaining, reset } = await limiter.limit(ip)
    
    if (!success) {
      return NextResponse.json(
        { error: 'Too Many Requests' },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': limit.toString(),
            'X-RateLimit-Remaining': remaining.toString(),
            'X-RateLimit-Reset': reset.toString(),
          },
        }
      )
    }
  }

  // 4. ADMIN AUTHENTICATION (JOSE JWT)
  if ((pathname.startsWith('/admin') && pathname !== '/admin/login') || pathname.startsWith('/api/admin')) {
    const authCookie = request.cookies.get('admin_jwt')
    const secretKey = process.env.JWT_SECRET

    if (!authCookie || !authCookie.value) {
      return getUnauthorizedResponse(pathname, request.url)
    }

    try {
      if (!secretKey) throw new Error('JWT_SECRET missing')
      const secret = new TextEncoder().encode(secretKey)
      await jwtVerify(authCookie.value, secret)
      // Valid token, proceed
    } catch (err) {
      console.error('JWT Verification failed:', err)
      return getUnauthorizedResponse(pathname, request.url)
    }
  }

  return response
}

function getUnauthorizedResponse(pathname: string, url: string) {
  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.redirect(new URL('/admin/login', url))
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
