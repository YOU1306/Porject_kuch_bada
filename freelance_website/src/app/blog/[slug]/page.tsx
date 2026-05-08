import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const blogData: Record<string, { title: string; category: string; date: string; seoDesc: string; content: string; relatedService: string }> = {
  '5-exercises-chronic-lower-back-pain': {
    title: '5 Exercises for Chronic Lower Back Pain (That Actually Work)',
    category: 'Pain Management',
    date: 'April 10, 2026',
    seoDesc: '5 evidence-based exercises for chronic lower back pain recommended by Exercise Physiologists in Penrith NSW.',
    relatedService: 'back-neck-joint-pain',
    content: `
Chronic lower back pain affects millions of Australians, and it's one of the most common reasons people visit an Exercise Physiologist in Penrith. The good news? Research consistently shows that targeted exercise is one of the most effective treatments for managing and reducing lower back pain.

Here are five evidence-based exercises our Exercise Physiologists at Penrith Exercise Physiology recommend for chronic lower back pain:

## 1. Dead Bug

The dead bug is a core stabilisation exercise that teaches your deep abdominal muscles to support your spine without overloading your back.

**How to do it:** Lie on your back with arms reaching toward the ceiling and knees bent at 90 degrees. Slowly lower your right arm overhead while extending your left leg, keeping your lower back flat against the floor. Return and repeat on the opposite side.

**Sets/Reps:** 3 sets of 8–10 reps per side

## 2. Bird Dog

This exercise improves spinal stability and coordination while training the muscles that support your lower back.

**How to do it:** Start on all fours with a neutral spine. Extend your right arm forward and left leg backward simultaneously, forming a straight line. Hold for 2 seconds, return, and switch sides.

**Sets/Reps:** 3 sets of 8–10 reps per side

## 3. Glute Bridge

Weak glutes are a major contributor to lower back pain. The glute bridge targets these muscles directly while also promoting hip extension.

**How to do it:** Lie on your back with knees bent and feet flat on the floor. Push through your heels to lift your hips until your body forms a straight line from shoulders to knees. Squeeze your glutes at the top and lower slowly.

**Sets/Reps:** 3 sets of 12–15 reps

## 4. Cat-Cow Stretch

This gentle mobility exercise helps reduce stiffness and improve the range of motion in your thoracic and lumbar spine.

**How to do it:** On all fours, slowly arch your back downward (cow) then round it upward (cat), flowing smoothly between positions with your breath.

**Sets/Reps:** 2–3 sets of 10 cycles

## 5. Wall Sit

The wall sit builds endurance in your quadriceps and glutes — muscles that reduce loading on your lower back during daily activities.

**How to do it:** Stand with your back against a wall and slide down until your thighs are parallel to the floor. Hold the position, keeping your back flat against the wall.

**Sets/Reps:** 3 holds of 20–30 seconds, progressing to 60 seconds

## Important Notes

These exercises are general guidelines. If you're experiencing chronic lower back pain, we strongly recommend seeing an accredited Exercise Physiologist for a personalised assessment and program. What works for one person may not be appropriate for another.

At Penrith Exercise Physiology, our team can assess your specific condition, identify the root cause of your pain, and design a targeted program that safely progresses you toward your goals.

**Ready to get started?** Book your initial consultation today and receive 20% off as part of our opening special.
    `,
  },
  'exercise-physiology-vs-physiotherapy': {
    title: 'How Exercise Physiology Differs from Physiotherapy',
    category: 'Education',
    date: 'April 5, 2026',
    seoDesc: 'Learn the key differences between Exercise Physiology and Physiotherapy, and when to see each professional in Penrith NSW.',
    relatedService: 'exercise-programming',
    content: `
One of the most common questions we hear at Penrith Exercise Physiology is: "What's the difference between an Exercise Physiologist and a Physiotherapist?" It's a great question — and understanding the distinction can help you choose the right professional for your needs.

## Education & Qualifications

**Exercise Physiologists (EPs)** hold a minimum 4-year university degree in clinical exercise science and are accredited by ESSA (Exercise & Sports Science Australia). Their training focuses extensively on exercise prescription for clinical populations — people with chronic diseases, injuries, disabilities, and mental health conditions.

**Physiotherapists** also complete a 4-year university degree (or a 2-year graduate entry masters) with a focus on manual therapy, joint mobilisation, and acute injury management.

## Treatment Approach

The biggest difference lies in the treatment approach:

- **Physiotherapy** tends to focus on hands-on manual therapy (massage, joint mobilisation, dry needling) and acute injury management. Physio sessions often involve more passive treatment.
- **Exercise Physiology** focuses on active exercise-based interventions. EPs prescribe structured, progressive exercise programs that patients perform under supervision and independently.

## When to See Each Professional

**See a Physiotherapist when:**
- You have an acute injury (first 1–2 weeks)
- You need hands-on manual therapy
- You need a diagnosis of a musculoskeletal condition
- You need dry needling or joint mobilisation

**See an Exercise Physiologist when:**
- You need ongoing exercise-based rehabilitation
- You're managing a chronic disease (diabetes, heart disease, COPD)
- You need a structured return-to-sport or return-to-work program
- You're an NDIS participant needing capacity building
- You want a personalised exercise program that accounts for health conditions
- You have a Medicare EPC referral for allied health

## Working Together

The truth is, Exercise Physiologists and Physiotherapists work best together. Many patients see both — a physio for acute management and manual therapy, and an EP for long-term exercise rehabilitation and chronic disease management.

At Penrith Exercise Physiology, we regularly collaborate with local physiotherapy practices to provide coordinated care for our patients.

## The Bottom Line

If you need someone to prescribe, supervise, and progress a clinical exercise program — especially for chronic conditions, injuries, or disabilities — an Exercise Physiologist is the specialist to see.

**Want to learn more?** Book a consultation with our team at Penrith Exercise Physiology and discover how we can help you achieve your health goals.
    `,
  },
  'ndis-exercise-physiology-what-youre-entitled-to': {
    title: "NDIS and Exercise Physiology: What You're Entitled To",
    category: 'NDIS',
    date: 'March 28, 2026',
    seoDesc: 'Complete guide to NDIS Exercise Physiology services in Penrith NSW. Funding categories, eligibility, and how to access services.',
    relatedService: 'ndis-support',
    content: `
If you're an NDIS participant in the Penrith region, you may be entitled to Exercise Physiology services as part of your plan. At Penrith Exercise Physiology, we're a registered NDIS provider committed to helping participants build physical capacity, independence, and quality of life through exercise.

## What is Exercise Physiology Under the NDIS?

Exercise Physiology is classified as a therapeutic support under the NDIS. Our accredited Exercise Physiologists design adapted exercise programs that help participants improve:

- **Physical capacity** — strength, endurance, balance, and coordination
- **Functional independence** — ability to perform daily tasks
- **Health and wellbeing** — managing secondary conditions related to disability
- **Social participation** — building confidence to engage in community activities

## Which NDIS Funding Category Covers EP?

Exercise Physiology typically falls under two categories:

**Category 12 — Improved Health and Wellbeing**
This covers therapeutic activities aimed at improving health outcomes, including exercise programs, wellness activities, and health monitoring.

**Category 15 — Improved Daily Living (Therapeutic Supports)**
This covers allied health assessments, therapy sessions, and capacity-building programs delivered by registered providers.

Your plan manager or support coordinator can confirm which category applies to your specific plan.

## How to Access EP Through the NDIS

1. **Check your plan** — Look for funding under Category 12 or 15
2. **Contact us** — We can confirm eligibility and book your first session
3. **Bring your plan details** — We'll need your NDIS number and plan manager info
4. **Start your program** — We handle all billing directly with your plan manager or the NDIA

## What Type of Plan Management?

We work with all plan management types:
- **Self-managed** — You pay and claim reimbursement
- **Plan-managed** — Your plan manager processes our invoices
- **NDIA-managed** — We invoice the NDIA directly

## What to Expect from NDIS EP Sessions

Our sessions are tailored to each participant's abilities, goals, and interests. We focus on making exercise fun and engaging while building toward meaningful functional goals. Sessions can include:

- Gym-based exercises adapted to your ability
- Balance and coordination training
- Strength and conditioning programs
- Group exercise sessions (where appropriate)
- Community-based activity programs
- Support worker education and training

We provide regular progress reports aligned with your NDIS goals, which can support your annual plan review.

## Our Commitment to NDIS Participants

At Penrith Exercise Physiology, we believe every person deserves access to the benefits of exercise. Our team has extensive experience working with participants of all ages and ability levels, and we're committed to creating a welcoming, inclusive environment.

**Ready to get started?** Contact our team to discuss how we can support your NDIS goals.
    `,
  },
}

export async function generateStaticParams() {
  return Object.keys(blogData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = blogData[slug]
  if (!post) return {}
  return {
    title: post.title,
    description: post.seoDesc,
    openGraph: { title: post.title, description: post.seoDesc, type: 'article', publishedTime: post.date },
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogData[slug]
  if (!post) notFound()

  // Simple markdown-ish rendering
  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      const trimmed = line.trim()
      if (trimmed.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-dark mt-8 mb-3">{trimmed.replace('## ', '')}</h2>
      if (trimmed.startsWith('**') && trimmed.endsWith('**')) return <p key={i} className="font-semibold text-dark mt-4 mb-1">{trimmed.replace(/\*\*/g, '')}</p>
      if (trimmed.startsWith('- ')) return <li key={i} className="text-muted ml-4 list-disc">{trimmed.replace('- ', '')}</li>
      if (trimmed === '') return <br key={i} />
      return <p key={i} className="text-muted leading-relaxed">{trimmed}</p>
    })
  }

  return (
    <div className="pt-20">
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <span className="inline-block px-2.5 py-1 rounded-full bg-white/10 text-white text-xs font-semibold mb-4">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-display)' }}>{post.title}</h1>
          <p className="text-sm text-white/50">{post.date}</p>
        </div>
      </section>

      <article className="section-pad bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-custom">
          {renderContent(post.content)}

          <div className="mt-12 bg-light-bg rounded-xl p-6 border border-gray-100">
            <h3 className="font-bold text-dark mb-2">Related Service</h3>
            <Link href={`/services/${post.relatedService}`} className="text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
              View our {post.relatedService.replace(/-/g, ' ')} service →
            </Link>
          </div>
        </div>
      </article>

      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'Article',
          headline: post.title, datePublished: post.date,
          author: { '@type': 'Organization', name: 'Penrith Exercise Physiology' },
          publisher: { '@type': 'Organization', name: 'Penrith Exercise Physiology' },
        }).replace(/</g, '\\u003c'),
      }} />
    </div>
  )
}
