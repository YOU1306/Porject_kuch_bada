import { NextRequest, NextResponse } from 'next/server'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import { jwtVerify } from 'jose'
import { logger } from '@/lib/logger'
import { rateLimitConfig, adminConfig } from '@/lib/config'

// Initialize Upstash Redis for Edge (Proxy must use Edge-compatible clients)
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
    leads: new Ratelimit({ 
      redis, 
      limiter: Ratelimit.slidingWindow(rateLimitConfig.leads.limit, rateLimitConfig.leads.window) 
    }),
    waitlist: new Ratelimit({ 
      redis, 
      limiter: Ratelimit.slidingWindow(rateLimitConfig.waitlist.limit, rateLimitConfig.waitlist.window) 
    }),
    aiChat: new Ratelimit({ 
      redis, 
      limiter: Ratelimit.slidingWindow(rateLimitConfig.aiChat.limit, rateLimitConfig.aiChat.window) 
    }),
    admin: new Ratelimit({ 
      redis, 
      limiter: Ratelimit.slidingWindow(rateLimitConfig.admin.limit, rateLimitConfig.admin.window) 
    }),
    generic: new Ratelimit({ 
      redis, 
      limiter: Ratelimit.slidingWindow(rateLimitConfig.generic.limit, rateLimitConfig.generic.window) 
    }),
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const ip = request.headers.get('x-forwarded-for') || '127.0.0.1'
  
  // 1. ADD SECURITY HEADERS & REQUEST ID
  const response = NextResponse.next()
  const requestId = crypto.randomUUID()
  response.headers.set('X-Request-ID', requestId)
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-XSS-Protection', '1; mode=block')

  // Log incoming request
  logger.info({
    type: 'request',
    method: request.method,
    url: request.nextUrl.pathname,
    ip,
    requestId,
  })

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
    const authCookie = request.cookies.get(adminConfig.cookie.name)
    const secretKey = adminConfig.jwtSecret()

    if (!authCookie || !authCookie.value) {
      return getUnauthorizedResponse(pathname, request.url)
    }

    try {
      if (!secretKey) throw new Error('JWT_SECRET missing')
      const secret = new TextEncoder().encode(secretKey)
      await jwtVerify(authCookie.value, secret)
      // Valid token, proceed
    } catch (err) {
      logger.error({ err, context: 'jwt_verification_failed', pathname })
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
