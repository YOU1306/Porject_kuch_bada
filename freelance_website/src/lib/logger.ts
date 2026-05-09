import pino from 'pino'

// Configure Pino for structured JSON logging
export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  formatters: {
    level: (label) => {
      return { level: label.toUpperCase() }
    },
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  ...(process.env.NODE_ENV === 'development' && {
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
      },
    },
  }),
})

export const logRequest = (
  method: string,
  url: string,
  ip: string,
  requestId: string,
  latencyMs?: number
) => {
  logger.info({
    type: 'request',
    method,
    url,
    ip,
    requestId,
    latencyMs,
  })

  // Hook for Datadog / Logtail
  // e.g. return fetch('https://in.logtail.com', { ... })
}

export const logError = (
  error: Error | unknown,
  context?: Record<string, unknown>
) => {
  logger.error({
    type: 'error',
    err: error,
    ...context,
  })

  // Hook for Sentry
  // e.g. Sentry.captureException(error, { extra: context })
}
