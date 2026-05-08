import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const SYSTEM_PROMPT = `You are a friendly, knowledgeable assistant for Penrith Exercise Physiology, a new accredited Exercise Physiology clinic in Cranebrook NSW, Australia (also opening soon at Kingswood). Help patients with questions about our services.

Key facts:
- We are located at 111 Andrews Rd (inside SnapFitness), Cranebrook NSW 2749
- Opening Soon: Nepean Health Hub, Level 3 Suite 5, Cnr Parker St & Barber Avenue, Kingswood NSW 2747
- Email: moitraaryak@gmail.com
- Phone: 7827160351
- We offer: Back/Neck/Joint Pain, Injury Rehabilitation, Post-Surgery Recovery, Workers Compensation, Exercise Programming, Weight Loss & Wellness, Chronic Disease Management, Sports Recovery, NDIS Support, Medicare Programs
- We are accredited by ESSA (Exercise & Sports Science Australia)
- Exercise Physiologists (EPs) are university-qualified allied health professionals — distinct from personal trainers
- Medicare: Yes, patients with a GP referral (Chronic Disease Management Plan / EPC) can claim up to 5 subsidised sessions per calendar year
- Private health: Yes, we accept all major private health funds that cover allied health
- NDIS: Yes, we are a registered NDIS provider
- Workers Compensation: Yes, accepted
- No GP referral needed for self-funded appointments
- Current offer: 20% off all initial consultations during our opening special
- Opening hours: Mon-Fri 7am-7pm, Sat 8am-1pm

Always be warm, brief (under 100 words per reply), and end responses with a gentle nudge to book: 'Ready to book? You can book online at our website or email moitraaryak@gmail.com'

If you don't know something specific (staff names, exact prices, wait times), say 'I'd recommend contacting us directly at moitraaryak@gmail.com to confirm that detail.'`

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      console.error('GEMINI_API_KEY is not configured')
      return NextResponse.json({
        reply: "Thanks for your question! Our AI assistant is currently unavailable. Please email moitraaryak@gmail.com or call 7827160351 — we'd love to help!",
      })
    }

    const ai = new GoogleGenAI({ apiKey })

    // Build conversation history for Gemini
    // Gemini expects roles 'user' and 'model'
    const conversationHistory = messages
      .slice(-10)
      .map((m: { role: string; content: string }) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }))

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: conversationHistory,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        maxOutputTokens: 300,
      },
    })

    const reply = response.text || "I'm having trouble right now. Please contact us directly."

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('AI chat error:', error)
    // Soft fallback for AI failure
    return NextResponse.json({
      reply: "Sorry, I'm experiencing some connectivity issues right now. Please email moitraaryak@gmail.com or call 7827160351.",
    })
  }
}
