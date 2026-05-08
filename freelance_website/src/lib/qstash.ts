import { Client } from '@upstash/qstash'

export const qstashConfigured = 
  process.env.QSTASH_TOKEN && process.env.QSTASH_URL ? true : false

export const qstashClient = qstashConfigured 
  ? new Client({ token: process.env.QSTASH_TOKEN! }) 
  : null

function isLocalEnvironment(): boolean {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || ''
  return siteUrl.includes('localhost') || siteUrl.includes('127.0.0.1')
}

export async function enqueueJob(endpoint: string, payload: any) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  // Use local mock if QStash isn't configured OR if running on localhost
  // (QStash cloud cannot reach loopback addresses)
  if (!qstashClient || isLocalEnvironment()) {
    console.log('[LOCAL QUEUE MOCK] Job would be sent to QStash:', endpoint, payload)
    
    // In local dev, simulate by directly calling the endpoint
    fetch(`${baseUrl}/api/jobs/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(e => console.error('Mock Local job failed', e))
    
    return { mock: true }
  }

  const destination = `${baseUrl}/api/jobs/${endpoint}`
  
  return await qstashClient.publishJSON({
    url: destination,
    body: payload,
    retries: 3, // Enable robust retries
  })
}

