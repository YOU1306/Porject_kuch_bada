export interface FaqItem {
  question: string
  answer: string
  category: string
}

export const faqs: FaqItem[] = [
  // General
  {
    question: 'Do I need a GP referral to see an Exercise Physiologist?',
    answer: 'No GP referral is needed for self-funded or private health insurance appointments. However, if you wish to access Medicare-subsidised sessions, you will need a referral from your GP as part of a Chronic Disease Management Plan (EPC). Workers Compensation and NDIS participants may also need referrals depending on their plan type.',
    category: 'General',
  },
  {
    question: 'Is Exercise Physiology covered by Medicare?',
    answer: "Yes! If you have a chronic medical condition, your GP can set up a Chronic Disease Management Plan (also called an Enhanced Primary Care or EPC plan) that includes Exercise Physiology. You're eligible for up to 5 Medicare-subsidised allied health sessions per calendar year. Ask your GP about eligibility.",
    category: 'General',
  },
  {
    question: 'What is the difference between an Exercise Physiologist and a Personal Trainer?',
    answer: 'An Exercise Physiologist (EP) holds a minimum 4-year university degree in clinical exercise science and is accredited by ESSA (Exercise & Sports Science Australia). EPs are registered allied health professionals who can prescribe exercise for people with chronic diseases, disabilities, injuries, and mental health conditions. Personal trainers typically hold a Certificate III or IV and are not qualified to work with clinical populations.',
    category: 'General',
  },
  {
    question: 'Is Exercise Physiology covered by private health insurance?',
    answer: 'Yes, most major private health insurance funds cover Exercise Physiology under their extras or allied health benefits. This includes funds like Bupa, Medibank, HCF, NIB, and more. We offer on-the-spot claiming via HICAPS at our clinic. Check with your specific fund for your coverage level and annual limits.',
    category: 'General',
  },
  {
    question: 'What should I bring to my first appointment?',
    answer: "Please bring comfortable exercise clothing and supportive shoes, any relevant medical reports or imaging (X-rays, MRI, etc.), your GP referral if you're claiming on Medicare, your private health insurance card, and a list of any medications you're currently taking. Don't worry about bringing water — we have that covered!",
    category: 'General',
  },
  // Appointments
  {
    question: 'How long is an initial consultation?',
    answer: 'Initial consultations are typically 45–60 minutes. This gives us time for a thorough health and injury history, physical assessment, goal setting, and the design of your initial exercise program. Follow-up sessions are usually 30–45 minutes.',
    category: 'Appointments',
  },
  {
    question: 'Can I book online?',
    answer: "Yes! You can book online through our website by visiting the Book page, or by calling us directly. We also accept bookings via email at moitraaryak@gmail.com. We'll confirm your appointment within 2 hours of your enquiry.",
    category: 'Appointments',
  },
  {
    question: 'What is your cancellation policy?',
    answer: "We understand that plans change. We ask for at least 24 hours' notice for cancellations or rescheduling. Late cancellations or no-shows may incur a fee to cover the reserved appointment time.",
    category: 'Appointments',
  },
  {
    question: 'Do you offer telehealth appointments?',
    answer: 'Yes, we offer telehealth consultations for patients who are unable to attend in person. Telehealth is available for initial consultations, program reviews, and check-ins. Contact us to arrange a telehealth session.',
    category: 'Appointments',
  },
  // Services
  {
    question: 'What conditions do you treat?',
    answer: "We provide Exercise Physiology services for a wide range of conditions including back and neck pain, sports injuries, post-surgery rehabilitation, chronic diseases (diabetes, heart disease, COPD, cancer), mental health conditions, obesity and weight management, arthritis, and neurological conditions. If you're unsure whether we can help, contact us — we're happy to discuss your situation.",
    category: 'Services',
  },
  {
    question: 'Do you work with NDIS participants?',
    answer: "Yes! Penrith Exercise Physiology is a registered NDIS provider. We work with self-managed, plan-managed, and NDIA-managed participants. Our services can fall under 'Improved Health and Wellbeing' or 'Improved Daily Living' categories. Contact us or your support coordinator to get started.",
    category: 'Services',
  },
  {
    question: "Do you handle Worker's Compensation claims?",
    answer: "Yes, we are experienced in managing Worker's Compensation cases in NSW. We work within the icare framework, handle all insurer reporting, and communicate directly with case managers. Your GP or insurer can refer you to us for exercise-based rehabilitation.",
    category: 'Services',
  },
  // Costs
  {
    question: 'How much do sessions cost?',
    answer: "Our fees are competitive and vary depending on the type and duration of your session. Initial consultations, follow-up sessions, and group sessions are priced differently. We offer Medicare rebates, private health claiming, NDIS billing, and Workers Compensation billing. Contact us for our current fee schedule.",
    category: 'Costs',
  },
  {
    question: 'Do you offer any discounts?',
    answer: "Yes! We're currently offering 20% off all initial consultations as part of our opening special. This applies to self-funded, private health, and Medicare patients. The offer is valid for a limited time — book online to secure your discounted session.",
    category: 'Costs',
  },
  // Location
  {
    question: 'Where are you located?',
    answer: "Our main clinic is located at 111 Andrews Rd (inside SnapFitness), Cranebrook NSW 2749. We're easy to find with plenty of free parking available. We're also opening a second clinic at Nepean Health Hub, Level 3, Suite 5, Cnr Parker St & Barber Avenue, Kingswood NSW 2747 — join our waitlist to be notified when we open!",
    category: 'Location',
  },
  {
    question: 'What are your opening hours?',
    answer: 'Our Cranebrook clinic is open Monday to Friday 7:00am–7:00pm and Saturday 8:00am–1:00pm. We are closed on Sundays and public holidays. Early morning and evening appointments are available for those who work standard hours.',
    category: 'Location',
  },
  {
    question: 'Is parking available?',
    answer: "Yes, there is free parking available at our Cranebrook location. The clinic is located inside SnapFitness at 111 Andrews Rd, with a large carpark directly in front of the premises.",
    category: 'Location',
  },
]

export const faqCategories = [...new Set(faqs.map((f) => f.category))]

export function getFaqsByCategory(category: string): FaqItem[] {
  return faqs.filter((f) => f.category === category)
}
