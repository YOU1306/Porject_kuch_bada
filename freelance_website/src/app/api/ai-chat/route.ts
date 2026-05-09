// MODIFIED FOR BOOKING/FORM FIX - AI chat with improved error handling and debug logging
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { prisma } from '@/lib/prisma'
import { logger } from '@/lib/logger'
import { siteConfig } from '@/lib/config'
import { handleApiError } from '@/lib/api-error'
import { GoogleGenAI } from '@google/genai'

// MODIFIED FOR BOOKING/FORM FIX - Updated phone number in system prompt
const SYSTEM_PROMPT = `You are a friendly, knowledgeable assistant for ${siteConfig.name}, a new accredited Exercise Physiology clinic in ${siteConfig.locations.cranebrook.suburb} NSW, Australia (also opening soon at Kingswood). Help patients with questions about our services.

Key facts:
- We are located at ${siteConfig.locations.cranebrook.address}, ${siteConfig.locations.cranebrook.suburb} NSW ${siteConfig.locations.cranebrook.postcode}
- Opening Soon: ${siteConfig.locations.kingswood.venue}, ${siteConfig.locations.kingswood.address}, ${siteConfig.locations.kingswood.suburb} NSW ${siteConfig.locations.kingswood.postcode}
- Email: ${siteConfig.email}
- Phone: ${siteConfig.phone}
- We offer: Back/Neck/Joint Pain, Injury Rehabilitation, Post-Surgery Recovery, Workers Compensation, Exercise Programming, Weight Loss & Wellness, Chronic Disease Management, Sports Recovery, NDIS Support, Medicare Programs
- We are accredited by ESSA (Exercise & Sports Science Australia)
- Exercise Physiologists (EPs) are university-qualified allied health professionals — distinct from personal trainers
- Medicare: Yes, patients with a GP referral (Chronic Disease Management Plan / EPC) can claim up to 5 subsidised sessions per calendar year
- Private health: Yes, we accept all major private health funds that cover allied health
- NDIS: Yes, we are a registered NDIS provider
- Workers Compensation: Yes, accepted
- No GP referral needed for self-funded appointments
- Current offer: ${siteConfig.openingSpecial.discount}% off all initial consultations during our opening special
- Opening hours: Mon-Fri 7am-7pm, Sat 8am-1pm

Always be warm, brief (under 100 words per reply), and end responses with a gentle nudge to book: 'Ready to book? You can book online at our website or email ${siteConfig.email}'

If you don't know something specific (staff names, exact prices, wait times), say 'I'd recommend contacting us directly at ${siteConfig.email} to confirm that detail.'

Please answer questions concisely and helpfully. Be professional but warm. If you cannot answer medical questions (beyond general exercise physiology info), suggest they call the clinic.

IMPORTANT: This is a healthcare-related conversation. Be supportive but do not provide medical diagnoses or treatment plans. Always encourage consulting with the actual exercise physiologists for personalized advice.`

// Schema validation for chat input - supports both message string and messages array
const chatSchema = z.object({
  message: z.string()
    .min(1, 'Message is required')
    .max(500, 'Message too long (max 500 characters)')
    .optional(),
  messages: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string()
  })).optional(),
}).refine((data) => data.message || (data.messages && data.messages.length > 0), {
  message: 'Either message or messages array is required',
})

// MODIFIED FOR BOOKING/FORM FIX - Updated POST handler with debug logging and phone number fixes
export async function POST(request: NextRequest) {
  // Set timeout for AI response (30 seconds)
  const timeoutPromise = new Promise((_, reject) => 
    setTimeout(() => reject(new Error('AI response timeout')), 30000)
  )
  
  try {
    const body = await request.json()
    
    // MODIFIED FOR BOOKING/FORM FIX - Debug logging
    logger.debug({ context: 'ai_chat', body: JSON.stringify(body), message: 'Received chat request' })
    
    // Validate input - supports both message string and messages array
    const validation = chatSchema.safeParse(body)
    if (!validation.success) {
      logger.warn({ context: 'ai_chat', error: validation.error.message, message: 'Invalid request body' })
      return NextResponse.json({
        reply: `I didn't understand that. Please try again or contact us at ${siteConfig.email}.`,
        error: 'Invalid request',
      }, { status: 400 })
    }
    
    // Extract message from either format
    let userMessage: string
    if (validation.data.message) {
      userMessage = validation.data.message
    } else if (validation.data.messages && validation.data.messages.length > 0) {
      // Get the last user message from the messages array
      const lastUserMessage = validation.data.messages.filter(m => m.role === 'user').pop()
      userMessage = lastUserMessage?.content || ''
    } else {
      logger.warn({ context: 'ai_chat', message: 'No message content found in request' })
      return NextResponse.json({
        reply: `I didn't receive a message. Please try again or contact us at ${siteConfig.email}.`,
        error: 'No message content',
      }, { status: 400 })
    }
    
    // MODIFIED FOR BOOKING/FORM FIX - Debug logging
    logger.debug({ context: 'ai_chat', userMessage: userMessage.substring(0, 50), hasApiKey: !!process.env.GEMINI_API_KEY, message: 'Processing chat message' })
    
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      logger.warn({ context: 'ai_chat', message: 'GEMINI_API_KEY not configured' })
      // MODIFIED FOR BOOKING/FORM FIX - Updated phone number in fallback
      return NextResponse.json({
        reply: `I'm currently unavailable. Please call the clinic at ${siteConfig.phone} for assistance.`,
        error: 'Service temporarily unavailable',
      })
    }

    const ai = new GoogleGenAI({ apiKey })

    // MODIFIED FOR BOOKING/FORM FIX - Debug logging
    logger.debug({ context: 'ai_chat', message: 'Calling Gemini API', model: 'gemini-2.5-flash' })

    // Race between AI generation and timeout
    const responsePromise = ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'system', parts: [{ text: SYSTEM_PROMPT }] },
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      },
    })

    const response = await Promise.race([responsePromise, timeoutPromise]) as Awaited<typeof responsePromise>;

    // MODIFIED FOR BOOKING/FORM FIX - Debug logging
    logger.debug({ context: 'ai_chat', hasResponse: !!response, hasText: !!response.text, message: 'Received Gemini response' })

    // MODIFIED FOR BOOKING/FORM FIX - Updated phone number in fallback
    let reply = response.text || `I'm not sure about that. Please call us at ${siteConfig.phone}.`
    
    // Add moderation notice for sensitive topics
    const sensitiveTopics = ['suicide', 'self-harm', 'emergency', 'urgent', 'pain', 'injury', 'hurt', 'sick']
    const hasSensitiveTopic = sensitiveTopics.some(topic => 
      userMessage.toLowerCase().includes(topic)
    )
    
    if (hasSensitiveTopic) {
      // MODIFIED FOR BOOKING/FORM FIX - Updated phone number in moderation notice
      reply += `\n\n⚠️ **Important:** I'm an AI assistant and cannot provide medical advice. For any health concerns, please contact our exercise physiologists directly at ${siteConfig.phone} or consult your healthcare provider.`
    }

    // Log chat for analytics (async, don't block response)
    prisma.chatLog.create({
      data: {
        message: userMessage.substring(0, 200), // Truncate for privacy
        reply: reply.substring(0, 200),
        createdAt: new Date(),
      }
    }).catch((err: unknown) => {
      logger.warn({ context: 'ai_chat', message: 'Failed to log chat', error: err })
    })

    logger.info({ context: 'ai_chat', message: 'Chat response generated', hasSensitiveTopic })

    return NextResponse.json({ reply })
  } catch (error: unknown) {
    // MODIFIED FOR BOOKING/FORM FIX - Debug logging for errors
    logger.error({ err: error, context: 'ai_chat', message: 'AI chat error occurred' })
    
    if (error instanceof Error && error.message === 'AI response timeout') {
      logger.error({ context: 'ai_chat', message: 'AI response timeout' })
      // MODIFIED FOR BOOKING/FORM FIX - Updated phone number in timeout message
      return NextResponse.json({
        reply: `I'm taking longer than expected. Please call ${siteConfig.phone} for immediate assistance.`,
        error: 'Timeout',
      }, { status: 504 })
    }
    
    return handleApiError(error)
  }
}
