import { NextRequest, NextResponse } from 'next/server'
import { SignJWT } from 'jose'
import { adminConfig } from '@/lib/config'
import { logger } from '@/lib/logger'

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json()
    
    // Get credentials from environment - no fallbacks in production
    const adminPassword = adminConfig.adminPassword()
    const secretKey = adminConfig.jwtSecret()
    
    // Check if required env vars are set
    if (!adminPassword || !secretKey) {
      logger.error({ 
        context: 'admin_login', 
        error: 'Missing required environment variables' 
      })
      return NextResponse.json(
        { error: 'Server configuration error' }, 
        { status: 500 }
      )
    }

    if (password !== adminPassword) {
      logger.warn({ 
        context: 'admin_login', 
        error: 'Invalid password attempt' 
      })
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
    }

    const secret = new TextEncoder().encode(secretKey)
    const token = await new SignJWT({ role: 'admin' })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('24h')
      .sign(secret)

    const response = NextResponse.json({ success: true })
    
    // Use secure cookie settings from config
    response.cookies.set({
      name: adminConfig.cookie.name,
      value: token,
      httpOnly: adminConfig.cookie.httpOnly,
      path: '/',
      secure: adminConfig.cookie.secure,
      sameSite: adminConfig.cookie.sameSite,
      maxAge: adminConfig.cookie.maxAge
    })
    
    logger.info({ context: 'admin_login', message: 'Admin logged in successfully' })
    return response
  } catch (error) {
    logger.error({ err: error, context: 'admin_login' })
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
