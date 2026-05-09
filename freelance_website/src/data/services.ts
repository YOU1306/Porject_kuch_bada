import {
  Activity,
  HeartPulse,
  Shield,
  Briefcase,
  Dumbbell,
  TrendingUp,
  Stethoscope,
  Zap,
  Users,
  FileHeart,
} from 'lucide-react'

export interface ServiceData {
  slug: string
  name: string
  icon: typeof Activity
  shortDescription: string
  longDescription: string[]
  howWeHelp: { title: string; description: string }[]
  whoIsThisFor: string
  firstSession: { step: number; title: string; description: string }[]
  faqs: { question: string; answer: string }[]
  relatedSlugs: string[]
  seoTitle: string
  seoDescription: string
}

export const services: ServiceData[] = [
  {
    slug: 'back-neck-joint-pain',
    name: 'Back, Neck & Joint Pain',
    icon: Activity,
    shortDescription: 'Evidence-based exercise therapy for chronic and acute pain. Our Exercise Physiologists help you move freely again.',
    longDescription: [
      'Back, neck, and joint pain are among the most common reasons Australians seek help from an Exercise Physiologist. Whether your pain is chronic, acute, or related to a specific injury, our accredited Exercise Physiologists in Penrith use evidence-based exercise therapy to address the root cause — not just mask the symptoms.',
      'At Penrith Exercise Physiology, we understand that pain affects every part of your life. From difficulty sleeping to reduced work capacity and missed activities with family, musculoskeletal pain can be debilitating. Our approach combines targeted strengthening exercises, mobility work, and pain science education to help you regain control.',
      'Our Cranebrook clinic is equipped with the tools and space to deliver personalised exercise programs designed specifically for your condition. Whether you\'re dealing with lower back pain, cervical neck issues, shoulder impingement, hip arthritis, or knee problems, we tailor every session to your needs and goals.',
    ],
    howWeHelp: [
      { title: 'Comprehensive Pain Assessment', description: 'We identify the biomechanical and functional drivers of your pain to create a targeted treatment plan.' },
      { title: 'Personalised Exercise Programs', description: 'Custom exercise routines built around your pain triggers, capacity, and daily life demands.' },
      { title: 'Movement Retraining', description: 'Learn how to move, lift, and sit with better mechanics to reduce pain and prevent recurrence.' },
      { title: 'Progressive Loading', description: 'Gradually building strength and resilience in affected areas using evidence-based loading protocols.' },
    ],
    whoIsThisFor: 'This service is ideal for anyone experiencing ongoing back pain, neck stiffness, shoulder or hip discomfort, or joint pain that limits daily activities. Whether your pain has been there for weeks or years, our Exercise Physiologists can help. You don\'t need a GP referral to get started — though Medicare patients with an EPC plan can access subsidised sessions.',
    firstSession: [
      { step: 1, title: 'Health & Pain History', description: 'We\'ll discuss your pain history, aggravating factors, medical background, and goals.' },
      { step: 2, title: 'Physical Assessment', description: 'A functional movement assessment to identify strength deficits, mobility restrictions, and pain triggers.' },
      { step: 3, title: 'Education', description: 'Understanding your condition and what the latest research says about effective management.' },
      { step: 4, title: 'Treatment Plan', description: 'A personalised exercise program you can start immediately, with clear progression milestones.' },
    ],
    faqs: [
      { question: 'How is exercise therapy different from just stretching?', answer: 'Exercise therapy is a structured, progressive approach prescribed by a university-qualified Exercise Physiologist. While stretching can provide temporary relief, exercise therapy addresses strength deficits, motor control issues, and tissue resilience that are often the root cause of pain.' },
      { question: 'Will exercise make my back pain worse?', answer: 'When prescribed correctly, exercise is one of the most effective treatments for back pain. Our Exercise Physiologists carefully assess your condition and design a program that starts at your current capacity, gradually increasing as your body adapts. Pain during treatment is carefully monitored and managed.' },
      { question: 'How many sessions will I need?', answer: 'This varies depending on the severity and duration of your condition. Most patients see significant improvement within 6–12 sessions. We\'ll discuss an estimated timeline at your initial consultation and adjust as needed.' },
    ],
    relatedSlugs: ['injury-rehabilitation', 'post-surgery-recovery', 'chronic-disease-management'],
    seoTitle: 'Back, Neck & Joint Pain Treatment in Penrith',
    seoDescription: 'Evidence-based exercise therapy for back, neck and joint pain from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'injury-rehabilitation',
    name: 'Injury Rehabilitation',
    icon: HeartPulse,
    shortDescription: 'Recover from injuries with guided exercise rehabilitation. Return to sport, work, and life faster and stronger.',
    longDescription: [
      'Injuries — whether from sport, work, or everyday life — can sideline you from the activities you love. At Penrith Exercise Physiology, our accredited Exercise Physiologists specialise in injury rehabilitation, helping you recover safely and return to full function as quickly as possible.',
      'Unlike passive treatments, exercise-based rehabilitation actively rebuilds the strength, flexibility, and coordination needed to perform at your best. We work alongside your existing healthcare team — GPs, physiotherapists, and surgeons — to ensure a coordinated recovery.',
      'Our Cranebrook clinic provides a supervised environment where you can perform your rehab exercises with expert guidance, real-time feedback, and progressive overload to ensure continued improvement without risking re-injury.',
    ],
    howWeHelp: [
      { title: 'Injury-Specific Programming', description: 'Exercise programs tailored to your exact injury type, severity, and recovery timeline.' },
      { title: 'Return-to-Sport Protocols', description: 'Structured progressions to safely get you back to sport with reduced risk of re-injury.' },
      { title: 'Functional Capacity Building', description: 'Rebuilding the physical capacity needed for work, daily activities, and recreational pursuits.' },
      { title: 'Collaborative Care', description: 'We work with your GP, physio, and surgeon to align your rehab with your overall treatment plan.' },
    ],
    whoIsThisFor: 'This service is for anyone recovering from a musculoskeletal injury — from ACL tears and rotator cuff injuries to ankle sprains and muscle strains. Whether you\'re an athlete, a weekend warrior, or recovering from a workplace incident, our team can help you rebuild safely.',
    firstSession: [
      { step: 1, title: 'Injury History Review', description: 'Detailed discussion of your injury, treatment so far, and recovery goals.' },
      { step: 2, title: 'Functional Assessment', description: 'Testing your current range of motion, strength, and movement capacity.' },
      { step: 3, title: 'Rehab Plan Design', description: 'Creating a phased rehabilitation program with clear milestones and timelines.' },
      { step: 4, title: 'Initial Exercise Session', description: 'Supervised practice of your first set of rehab exercises with form correction.' },
    ],
    faqs: [
      { question: 'Can I see an EP for a recent injury?', answer: 'Yes! Exercise Physiologists can help with both acute and chronic injuries. For recent injuries, we\'ll design a program that respects your healing timeline while maintaining as much function as possible.' },
      { question: 'Do I need to stop my physio to see an EP?', answer: 'Not at all. Exercise Physiologists and Physiotherapists complement each other. Physios typically focus on manual therapy and acute management, while EPs specialise in long-term exercise-based rehabilitation and return to function.' },
      { question: 'Is injury rehabilitation covered by my health fund?', answer: 'Yes, most private health funds cover Exercise Physiology under their allied health or extras cover. Check with your fund for specific details on your coverage level.' },
    ],
    relatedSlugs: ['back-neck-joint-pain', 'post-surgery-recovery', 'sports-recovery'],
    seoTitle: 'Injury Rehabilitation in Penrith',
    seoDescription: 'Expert injury rehabilitation from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'post-surgery-recovery',
    name: 'Post Surgery Recovery',
    icon: Shield,
    shortDescription: 'Structured post-surgical rehabilitation to rebuild strength, mobility and confidence after your procedure.',
    longDescription: [
      'Surgery is often just the first step in recovery. At Penrith Exercise Physiology, we provide structured post-surgical rehabilitation programs designed to help you regain strength, mobility, and confidence after your procedure.',
      'Our Exercise Physiologists work closely with your surgeon and broader healthcare team to ensure your rehab aligns with surgical protocols and healing timelines. We understand the specific rehabilitation requirements for a wide range of surgeries including joint replacements, ligament reconstructions, spinal procedures, and more.',
      'Our Cranebrook clinic provides a supportive, supervised environment where you can perform your rehab exercises with expert guidance — ensuring you recover safely while pushing your recovery forward at the right pace.',
    ],
    howWeHelp: [
      { title: 'Surgeon-Aligned Protocols', description: 'Rehabilitation programs that follow your surgeon\'s post-operative guidelines and timelines.' },
      { title: 'Graduated Strength Building', description: 'Progressive loading to safely rebuild muscle strength around the surgical site.' },
      { title: 'Range of Motion Recovery', description: 'Targeted exercises to restore full joint mobility and functional movement.' },
      { title: 'Confidence Restoration', description: 'Building trust in your body again through safe, progressive challenges and education.' },
    ],
    whoIsThisFor: 'This service is for anyone recovering from surgery — including knee and hip replacements, ACL and rotator cuff reconstructions, spinal fusions, foot and ankle procedures, and abdominal surgeries. Whether your surgery was 2 weeks ago or 6 months ago, we can help.',
    firstSession: [
      { step: 1, title: 'Surgical Review', description: 'Reviewing your procedure, surgeon\'s notes, and any restricted movements or timelines.' },
      { step: 2, title: 'Baseline Testing', description: 'Assessing your current range of motion, strength, and functional capacity.' },
      { step: 3, title: 'Phased Rehab Plan', description: 'A multi-phase program that progresses as your tissue heals and strength returns.' },
      { step: 4, title: 'Guided First Session', description: 'Starting with safe, appropriate exercises under close supervision.' },
    ],
    faqs: [
      { question: 'When can I start post-surgery rehab?', answer: 'This depends on your specific procedure and surgeon\'s advice. Many patients can begin gentle rehab within 1–2 weeks of surgery. We always coordinate with your surgical team before starting.' },
      { question: 'Can Medicare cover my post-surgery rehab?', answer: 'If you have a GP Management Plan (EPC), you may be eligible for up to 5 Medicare-subsidised Exercise Physiology sessions per calendar year. Ask your GP about a referral.' },
      { question: 'How long does post-surgery rehab take?', answer: 'Recovery timelines vary by procedure. A knee replacement may take 3–6 months, while an ACL reconstruction can take 9–12 months. We\'ll give you realistic timelines at your initial consultation.' },
    ],
    relatedSlugs: ['injury-rehabilitation', 'back-neck-joint-pain', 'exercise-programming'],
    seoTitle: 'Post Surgery Recovery in Penrith',
    seoDescription: 'Structured post-surgery rehabilitation from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'workers-compensation',
    name: "Worker's Compensation",
    icon: Briefcase,
    shortDescription: "Approved Worker's Compensation exercise rehabilitation to help you recover from workplace injuries and return to work.",
    longDescription: [
      "If you've been injured at work, Exercise Physiology can play a vital role in your recovery and return-to-work journey. At Penrith Exercise Physiology, we are experienced in managing Worker's Compensation claims and working within the icare NSW framework.",
      "Our accredited Exercise Physiologists design individualised exercise programs that address both your physical injury and the functional demands of your job. Whether you work in construction, healthcare, retail, or an office, we tailor your rehab to get you back to your specific work tasks safely.",
      "We handle all the paperwork, reporting, and insurer communication so you can focus on your recovery. Our Cranebrook clinic is conveniently located with flexible appointment times to fit around your schedule.",
    ],
    howWeHelp: [
      { title: 'Work-Specific Rehabilitation', description: "Exercise programs designed around the physical demands of your specific job role." },
      { title: 'Functional Capacity Evaluations', description: 'Objective testing of your physical capacity to support return-to-work planning.' },
      { title: 'Insurer Reporting', description: 'Comprehensive progress reports submitted directly to your insurer or case manager.' },
      { title: 'Graduated Return to Work', description: 'Structured programs to safely transition you from injury to full work duties.' },
    ],
    whoIsThisFor: "This service is for anyone with an active Worker's Compensation claim who has been referred by their doctor, insurer, or case manager for exercise-based rehabilitation. We accept all major Worker's Compensation insurers in NSW.",
    firstSession: [
      { step: 1, title: 'Claim & Injury Review', description: "Reviewing your Worker's Comp claim, injury details, and work role requirements." },
      { step: 2, title: 'Physical Assessment', description: 'Comprehensive functional testing to establish your baseline capacity.' },
      { step: 3, title: 'Return-to-Work Plan', description: 'A goal-oriented rehab plan aligned with your work duties and insurer expectations.' },
      { step: 4, title: 'Initial Treatment', description: 'Starting your supervised exercise program with clear reporting milestones.' },
    ],
    faqs: [
      { question: "Do I need pre-approval for Worker's Comp EP sessions?", answer: "In most cases, yes. Your GP or treating doctor can request approval from your insurer for Exercise Physiology sessions. We can help facilitate this process." },
      { question: "Will I have to pay anything out of pocket?", answer: "If your claim is approved, Worker's Compensation covers the full cost of your Exercise Physiology sessions. There are no out-of-pocket costs to you." },
      { question: 'How often will I need to attend?', answer: 'This depends on your injury and your insurer\'s approved treatment plan. Most patients attend 1–3 sessions per week during active rehabilitation.' },
    ],
    relatedSlugs: ['injury-rehabilitation', 'back-neck-joint-pain', 'exercise-programming'],
    seoTitle: "Worker's Compensation Exercise Physiology in Penrith",
    seoDescription: "Worker's Compensation exercise rehabilitation from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.",
  },
  {
    slug: 'exercise-programming',
    name: 'Exercise Programming',
    icon: Dumbbell,
    shortDescription: 'Personalised exercise programs designed by accredited Exercise Physiologists for your unique health goals.',
    longDescription: [
      "Whether you're new to exercise, returning after time off, or looking to level up your training, our Exercise Physiologists create personalised programs based on your health, goals, and lifestyle — not cookie-cutter templates.",
      'Unlike a personal trainer, an Exercise Physiologist is a university-qualified allied health professional who understands the clinical implications of exercise. This means we can safely prescribe exercise for people with injuries, chronic conditions, disabilities, or complex health histories.',
      'At our Cranebrook clinic, we provide supervised sessions where you learn proper form and technique, plus take-home programs so you can train confidently between appointments. We also offer ongoing program reviews to keep you progressing.',
    ],
    howWeHelp: [
      { title: 'Goal-Based Programming', description: 'Whether it\'s fitness, strength, flexibility, or function — your program matches your goals.' },
      { title: 'Clinical Exercise Prescription', description: 'Safe exercise prescription that accounts for any medical conditions or limitations.' },
      { title: 'Supervised Training Sessions', description: 'Learn correct technique with real-time feedback from a qualified professional.' },
      { title: 'Progressive Program Updates', description: 'Regular reviews and updates to keep your program challenging and effective.' },
    ],
    whoIsThisFor: 'This service is perfect for anyone who wants a structured, personalised exercise program — whether you\'re a complete beginner, managing a health condition, recovering from injury, or simply want expert guidance to reach your fitness goals safely.',
    firstSession: [
      { step: 1, title: 'Health Screening', description: 'A comprehensive review of your health history, medications, and any risk factors.' },
      { step: 2, title: 'Fitness Assessment', description: 'Baseline testing of strength, cardiovascular fitness, flexibility, and movement quality.' },
      { step: 3, title: 'Goal Setting', description: 'Collaborating on realistic, measurable goals with clear timelines.' },
      { step: 4, title: 'Program Delivery', description: 'Your first personalised program with supervised exercise practice.' },
    ],
    faqs: [
      { question: 'How is an EP different from a personal trainer?', answer: 'Exercise Physiologists hold a minimum 4-year university degree in clinical exercise science. We are registered allied health professionals who can prescribe exercise for people with chronic diseases, disabilities, injuries, and mental health conditions. Personal trainers typically hold a Certificate III or IV.' },
      { question: 'Can I use my health insurance for exercise programming?', answer: 'Yes! Exercise Physiology is covered by most private health funds under allied health or extras cover. You can claim on the spot with your health fund card at our clinic.' },
      { question: 'How often should I train?', answer: 'This depends on your goals and current fitness level. Most patients start with 2–3 sessions per week and adjust from there. We also provide home or gym programs for days between appointments.' },
    ],
    relatedSlugs: ['weight-loss-wellness', 'sports-recovery', 'chronic-disease-management'],
    seoTitle: 'Exercise Programming in Penrith',
    seoDescription: 'Personalised exercise programs from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'weight-loss-wellness',
    name: 'Weight Loss & Wellness',
    icon: TrendingUp,
    shortDescription: 'Sustainable weight loss and wellness programs combining exercise prescription with lifestyle coaching.',
    longDescription: [
      'Achieving and maintaining a healthy weight is about more than just dieting. At Penrith Exercise Physiology, we take an evidence-based, sustainable approach to weight loss that focuses on building long-term habits rather than quick fixes.',
      'Our accredited Exercise Physiologists understand the complex relationship between exercise, metabolism, nutrition, sleep, and stress. We design programs that fit your lifestyle, preferences, and health conditions — making exercise enjoyable and maintainable.',
      'Our Cranebrook clinic provides a warm, non-judgmental environment where you can work on your wellness goals at your own pace. No matter where you\'re starting from, we\'ll meet you there and help you move forward.',
    ],
    howWeHelp: [
      { title: 'Metabolic Exercise Prescription', description: 'Exercise programs optimised for metabolic health, fat loss, and muscle preservation.' },
      { title: 'Lifestyle Coaching', description: 'Practical strategies for sleep, stress management, and activity throughout the day.' },
      { title: 'Body Composition Tracking', description: 'Objective measurements to track progress beyond just the number on the scale.' },
      { title: 'Sustainable Habit Building', description: 'Building exercise and wellness habits that fit your real life and last long-term.' },
    ],
    whoIsThisFor: 'This service is ideal for anyone looking to manage their weight in a healthy, sustainable way. Whether you\'ve struggled with yo-yo dieting, have a medical condition like type 2 diabetes or PCOS that affects your weight, or simply want to feel healthier and more energetic.',
    firstSession: [
      { step: 1, title: 'Health & Lifestyle Assessment', description: 'Understanding your health history, lifestyle factors, previous attempts, and goals.' },
      { step: 2, title: 'Body Composition Analysis', description: 'Baseline measurements to track your progress accurately.' },
      { step: 3, title: 'Activity Planning', description: 'Designing an exercise program that fits your schedule and preferences.' },
      { step: 4, title: 'Wellness Roadmap', description: 'A holistic plan covering exercise, movement, sleep, and daily activity targets.' },
    ],
    faqs: [
      { question: 'Do you provide meal plans?', answer: 'Exercise Physiologists can provide general healthy eating guidance, but we don\'t prescribe specific meal plans — that\'s the role of an Accredited Practising Dietitian. We can refer you to a great local dietitian if needed.' },
      { question: 'Will I need to join a gym?', answer: 'Not necessarily! We can design programs for gym, home, outdoor, or a combination. Our supervised sessions at the Cranebrook clinic (inside SnapFitness) give you access to a full gym environment.' },
      { question: 'How fast will I see results?', answer: 'Most patients notice improvements in energy, mood, and fitness within 2–4 weeks. Visible body composition changes typically take 6–12 weeks of consistent effort. We focus on sustainable progress, not crash results.' },
    ],
    relatedSlugs: ['exercise-programming', 'chronic-disease-management', 'medicare-programs'],
    seoTitle: 'Weight Loss & Wellness in Penrith',
    seoDescription: 'Sustainable weight loss and wellness programs from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'chronic-disease-management',
    name: 'Chronic Disease Management',
    icon: Stethoscope,
    shortDescription: 'Exercise prescription for managing chronic conditions including diabetes, heart disease, COPD, and more.',
    longDescription: [
      'Exercise is one of the most powerful tools for managing chronic disease. At Penrith Exercise Physiology, our accredited Exercise Physiologists specialise in designing safe, effective exercise programs for people living with conditions like type 2 diabetes, cardiovascular disease, COPD, cancer, osteoporosis, and mental health conditions.',
      'The evidence is clear: regular, appropriately prescribed exercise can reduce symptoms, improve function, decrease medication requirements, and significantly improve quality of life for people with chronic conditions. But knowing what exercise to do — and how much — is where an Exercise Physiologist makes the difference.',
      'We work closely with your GP and specialists to ensure your exercise program complements your medical treatment. Our Cranebrook clinic provides a safe, supervised environment for your sessions, with ongoing monitoring and program adjustments as your condition improves.',
    ],
    howWeHelp: [
      { title: 'Condition-Specific Prescription', description: 'Exercise programs tailored to the specific physiological demands of your chronic condition.' },
      { title: 'Risk Monitoring', description: 'Ongoing monitoring of vital signs and symptoms to ensure safe exercise delivery.' },
      { title: 'GP Collaboration', description: 'Regular communication with your GP to align exercise with your medical management plan.' },
      { title: 'Self-Management Education', description: 'Teaching you how to safely manage exercise independently as your confidence grows.' },
    ],
    whoIsThisFor: 'This service is for anyone living with a chronic medical condition who wants to use exercise to improve their health. Common conditions we manage include type 2 diabetes, heart disease, COPD, osteoporosis, cancer (during and after treatment), arthritis, kidney disease, and mental health conditions.',
    firstSession: [
      { step: 1, title: 'Medical History Review', description: 'A thorough review of your condition, medications, recent test results, and risk factors.' },
      { step: 2, title: 'Functional Assessment', description: 'Testing your current exercise capacity, strength, balance, and cardiovascular fitness.' },
      { step: 3, title: 'Exercise Prescription', description: 'A clinically appropriate exercise program designed for your specific condition and goals.' },
      { step: 4, title: 'Supervised Session', description: 'Your first guided exercise session with close monitoring and form correction.' },
    ],
    faqs: [
      { question: 'Is it safe to exercise with my condition?', answer: 'Yes — when prescribed by a qualified Exercise Physiologist, exercise is safe and beneficial for the vast majority of chronic conditions. We carefully assess your individual risk factors and design a program that\'s safe for you.' },
      { question: 'Can I claim these sessions on Medicare?', answer: 'Yes! If your GP provides you with an Enhanced Primary Care (EPC) plan — also known as a Chronic Disease Management Plan — you can access up to 5 Medicare-subsidised Exercise Physiology sessions per calendar year.' },
      { question: 'What if I\'ve never exercised before?', answer: 'That\'s completely okay! Many of our chronic disease patients are new to structured exercise. We start at your level — which might be as simple as chair-based exercises or short walks — and progress gradually.' },
    ],
    relatedSlugs: ['medicare-programs', 'exercise-programming', 'weight-loss-wellness'],
    seoTitle: 'Chronic Disease Management Exercise Physiology in Penrith',
    seoDescription: 'Exercise prescription for chronic disease management from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'sports-recovery',
    name: 'Sports Recovery',
    icon: Zap,
    shortDescription: 'Performance-focused rehabilitation and recovery programs for athletes and active individuals.',
    longDescription: [
      'Whether you\'re a competitive athlete or a dedicated recreational player, sports injuries and performance plateaus can be frustrating. At Penrith Exercise Physiology, our Exercise Physiologists provide sports-specific rehabilitation and recovery programs designed to get you back to peak performance.',
      'We understand the unique demands of different sports — from the endurance needs of runners and cyclists to the explosive power required for team sports. Our programs address both the immediate injury and the underlying factors that may have contributed to it.',
      'Our Cranebrook clinic offers the equipment and expertise to deliver high-quality sports rehabilitation, from early-stage recovery through to full return-to-sport testing and clearance.',
    ],
    howWeHelp: [
      { title: 'Sport-Specific Rehab', description: 'Rehabilitation programs designed around the specific movement patterns and demands of your sport.' },
      { title: 'Performance Testing', description: 'Objective testing to benchmark your recovery and readiness to return to sport.' },
      { title: 'Injury Prevention Programs', description: 'Proactive programs to identify and address weaknesses before they become injuries.' },
      { title: 'Return-to-Play Protocols', description: 'Structured, graduated return-to-sport plans with clear benchmarks at each stage.' },
    ],
    whoIsThisFor: 'This service is for athletes— of all levels — recovering from sports injuries, dealing with overuse conditions, or looking to enhance recovery between training and competition. We work with runners, cyclists, footballers, netballers, rugby players, gym-goers, and more.',
    firstSession: [
      { step: 1, title: 'Sport & Injury Analysis', description: 'Understanding your sport, training load, competition schedule, and injury history.' },
      { step: 2, title: 'Movement Screening', description: 'Screening for movement dysfunctions, asymmetries, and injury risk factors.' },
      { step: 3, title: 'Performance Benchmarking', description: 'Baseline testing of strength, power, agility, and sport-specific movements.' },
      { step: 4, title: 'Recovery Program', description: 'A phased program targeting your immediate needs with long-term performance goals.' },
    ],
    faqs: [
      { question: 'Can an EP help with performance, not just rehab?', answer: 'Absolutely! While Exercise Physiologists are clinical experts in injury management, we also excel at performance programming. We can help you train smarter, address weaknesses, and optimise your physical preparation for competition.' },
      { question: 'Do I need to be a serious athlete?', answer: 'Not at all! We work with people of all levels — from weekend park runners to state-level competitors. If sport or physical activity is important to you, we can help.' },
      { question: 'How is this different from seeing a sports physio?', answer: 'Sports physiotherapists focus on diagnosis and hands-on manual therapy. Exercise Physiologists specialise in exercise prescription, programming, and supervised training. Many athletes benefit from seeing both — a physio for acute management and an EP for ongoing rehab and return to sport.' },
    ],
    relatedSlugs: ['injury-rehabilitation', 'exercise-programming', 'post-surgery-recovery'],
    seoTitle: 'Sports Recovery & Rehabilitation in Penrith',
    seoDescription: 'Sports recovery and rehabilitation from accredited Exercise Physiologists in Cranebrook & Kingswood, Penrith NSW. Medicare, NDIS & private health accepted. Book online today.',
  },
  {
    slug: 'ndis-support',
    name: 'NDIS Support',
    icon: Users,
    shortDescription: 'Registered NDIS provider offering exercise physiology services for participants across the Penrith region.',
    longDescription: [
      'Penrith Exercise Physiology is a registered NDIS provider, offering specialised Exercise Physiology services for participants across the Penrith and greater Western Sydney region. We understand the unique needs of people living with disabilities and are passionate about helping participants build physical capacity, independence, and quality of life through exercise.',
      'Our Exercise Physiologists have experience working with a wide range of disabilities including intellectual disabilities, autism spectrum disorder, Down syndrome, cerebral palsy, acquired brain injuries, and spinal cord injuries. We create programs that are fun, engaging, and adapted to each participant\'s abilities and goals.',
      'Whether your NDIS plan is self-managed, plan-managed, or NDIA-managed, we can work with you. Our Cranebrook clinic is fully accessible, and we offer flexible appointment times to suit participants and their support networks.',
    ],
    howWeHelp: [
      { title: 'Capacity Building Programs', description: 'Exercise programs focused on improving physical function, independence, and daily living skills.' },
      { title: 'Adaptive Exercise Design', description: 'Creatively adapting exercises to suit each participant\'s abilities, interests, and goals.' },
      { title: 'Support Network Collaboration', description: 'Working with support coordinators, families, and other providers to deliver holistic care.' },
      { title: 'Goal-Aligned Service Delivery', description: 'Aligning our services with your NDIS plan goals and providing evidence-based reporting.' },
    ],
    whoIsThisFor: 'This service is for NDIS participants in the Penrith region who have capacity building or health and wellbeing goals in their NDIS plan. We work with participants of all ages and ability levels, and welcome participants with support workers or family members at sessions.',
    firstSession: [
      { step: 1, title: 'NDIS Plan Review', description: 'Understanding your NDIS goals, funding categories, and current service team.' },
      { step: 2, title: 'Getting to Know You', description: 'Learning about your interests, abilities, communication preferences, and goals.' },
      { step: 3, title: 'Functional Assessment', description: 'A friendly, adapted assessment to understand your current physical capacity.' },
      { step: 4, title: 'Fun First Session', description: 'Starting with activities you enjoy while building towards your NDIS goals.' },
    ],
    faqs: [
      { question: 'What NDIS funding category covers Exercise Physiology?', answer: 'Exercise Physiology typically falls under "Improved Health and Wellbeing" (Category 12) or "Improved Daily Living" (Category 15 — Therapeutic Supports). Your plan manager or support coordinator can confirm your specific funding.' },
      { question: 'Do you provide reports for NDIS plan reviews?', answer: 'Yes! We provide detailed progress reports that document your functional improvements, goal achievement, and recommendations for ongoing support. These reports can be used to support your annual plan review.' },
      { question: 'Can my support worker attend sessions?', answer: 'Absolutely! Support workers, family members, and carers are welcome to attend and participate in sessions. We can also train support workers to assist with exercise programs between appointments.' },
    ],
    relatedSlugs: ['exercise-programming', 'chronic-disease-management', 'injury-rehabilitation'],
    seoTitle: 'NDIS Exercise Physiology in Penrith',
    seoDescription: 'Registered NDIS Exercise Physiology provider in Cranebrook & Kingswood, Penrith NSW. Capacity building, adaptive exercise and allied health support. Book online today.',
  },
  {
    slug: 'medicare-programs',
    name: 'Medicare / GP Referral Programs',
    icon: FileHeart,
    shortDescription: 'Access subsidised Exercise Physiology sessions through Medicare with a GP referral and chronic disease management plan.',
    longDescription: [
      'If you have a chronic medical condition, you may be eligible for Medicare-subsidised Exercise Physiology sessions through the Enhanced Primary Care (EPC) program — also known as a Chronic Disease Management Plan. At Penrith Exercise Physiology, we make accessing Medicare benefits simple and straightforward.',
      'Under this program, your GP creates a care plan that includes up to 5 allied health sessions per calendar year. These sessions are partially subsidised by Medicare, significantly reducing your out-of-pocket cost. Exercise Physiology is one of the allied health services covered under this program.',
      'Our Cranebrook clinic bulk-bills where possible and keeps gap fees minimal. We accept GP referrals from all practices in the Penrith region and take care of all Medicare claiming on the spot using HICAPS or online claiming.',
    ],
    howWeHelp: [
      { title: 'Easy Medicare Access', description: 'We guide you through the referral process and handle all Medicare claiming at the clinic.' },
      { title: 'GP Collaboration', description: 'Regular reporting to your GP on your progress to maintain continuity of care.' },
      { title: 'Maximise Your 5 Sessions', description: 'Strategic programming to get maximum benefit from your allocated Medicare sessions.' },
      { title: 'Ongoing Support Options', description: 'Affordable options to continue your program beyond your Medicare allocation if needed.' },
    ],
    whoIsThisFor: 'This service is for anyone with a chronic medical condition who has a GP Management Plan (EPC). Common qualifying conditions include type 2 diabetes, cardiovascular disease, COPD, osteoarthritis, obesity, cancer, mental health conditions, and musculoskeletal conditions lasting longer than 6 months.',
    firstSession: [
      { step: 1, title: 'Referral Check', description: 'Confirming your GP referral and Medicare eligibility before your first visit.' },
      { step: 2, title: 'Comprehensive Assessment', description: 'A thorough health and functional assessment aligned with your GP\'s care plan.' },
      { step: 3, title: 'Treatment Plan', description: 'A clinically focused exercise program designed to address your GP\'s referral goals.' },
      { step: 4, title: 'Medicare Claiming', description: 'We claim your Medicare rebate on the spot — no paperwork for you to process.' },
    ],
    faqs: [
      { question: 'How do I get a Medicare referral for Exercise Physiology?', answer: 'Ask your GP about a "Chronic Disease Management Plan" or "Enhanced Primary Care (EPC) plan." Your GP will assess your eligibility and, if appropriate, create a care plan that includes Exercise Physiology. You\'ll then bring the referral to your first appointment with us.' },
      { question: 'How much will I pay out of pocket?', answer: 'With Medicare, you\'ll receive a rebate of approximately $55–$58 per session. Our clinic fees are competitive, and we work to keep any gap payments as low as possible. We\'ll confirm exact costs when you book.' },
      { question: 'Can I get more than 5 sessions per year?', answer: 'Medicare allows up to 5 allied health sessions per calendar year under an EPC plan. If you need more sessions, you can continue as a private patient, use private health insurance, or discuss a new referral in the next calendar year.' },
    ],
    relatedSlugs: ['chronic-disease-management', 'weight-loss-wellness', 'back-neck-joint-pain'],
    seoTitle: 'Medicare Exercise Physiology in Penrith',
    seoDescription: 'Access Medicare-subsidised Exercise Physiology sessions in Cranebrook & Kingswood, Penrith NSW. GP referral programs, chronic disease management. Book online today.',
  },
]

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((s) => s.slug === slug)
}

export function getRelatedServices(slugs: string[]): ServiceData[] {
  return slugs.map((slug) => services.find((s) => s.slug === slug)).filter(Boolean) as ServiceData[]
}
