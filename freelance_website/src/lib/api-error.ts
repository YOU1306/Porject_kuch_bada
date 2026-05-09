import { NextResponse } from 'next/server'
import { z } from 'zod'
import { logError } from './logger'

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public details?: unknown
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/**
 * Standard utility to handle and format API responses.
 * Also catches Zod validation errors automatically.
 */
export function handleApiError(error: unknown) {
  // Capture robust structured log
  logError(error, { context: 'api_error_handler' })

  if (error instanceof z.ZodError) {
    return NextResponse.json(
      { error: 'Validation Error', details: error.issues },
      { status: 400 }
    )
  }

  if (error instanceof ApiError) {
    return NextResponse.json(
      { error: error.message, details: error.details },
      { status: error.statusCode }
    )
  }

  // Generic fallback
  return NextResponse.json(
    { error: 'Internal Server Error' },
    { status: 500 }
  )
}

/**
 * Circuit breaker fetch wrapper with Timeout (AbortController)
 */
export async function resilientFetch(
  url: string,
  options: RequestInit = {},
  timeoutMs: number = 8000
) {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeoutMs)
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    })
    clearTimeout(id)
    return response
  } catch (error) {
    clearTimeout(id)
    throw error
  }
}
