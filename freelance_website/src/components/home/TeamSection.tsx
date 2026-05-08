'use client'

import Link from 'next/link'
import { User } from 'lucide-react'
import { SectionWrapper, StaggerContainer, StaggerItem } from '@/components/ui/SectionWrapper'

const teamMembers = [
  {
    name: 'Dr. Emily Chen',
    title: 'Senior Exercise Physiologist',
    credentials: 'AEP, ESSA Accredited, BSc Exercise Science, MSc Clinical EP',
    bio: 'Emily brings 8 years of clinical experience in musculoskeletal rehabilitation and chronic disease management. She is passionate about helping patients regain function and independence through evidence-based exercise therapy.',
  },
  {
    name: 'Jack Morrison',
    title: 'Exercise Physiologist',
    credentials: 'AEP, ESSA Accredited, BSc Exercise & Sports Science',
    bio: 'Jack specialises in sports rehabilitation, NDIS support, and exercise programming for all ages. His approachable style and genuine passion for helping people move better makes every session engaging and effective.',
  },
  {
    name: 'Dr. Aisha Patel',
    title: 'Exercise Physiologist',
    credentials: 'AEP, ESSA Accredited, BExSc, PhD Candidate',
    bio: "Aisha's research background in pain science and her clinical expertise in workers' compensation rehabilitation make her a valuable addition to the team. She is dedicated to translating the latest research into practical patient outcomes.",
  },
]

export function TeamSection() {
  return (
    <SectionWrapper className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark mb-4">
            Your Exercise Physiologists
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Meet the team dedicated to helping you move better and feel stronger.
          </p>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member) => (
            <StaggerItem key={member.name}>
              <div className="bg-light-bg rounded-xl p-6 text-center card-hover border border-gray-100">
                {/* Avatar placeholder */}
                <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-5 flex items-center justify-center">
                  <User className="w-12 h-12 text-primary/50" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-1">{member.name}</h3>
                <p className="text-sm font-semibold text-primary mb-2">{member.title}</p>
                <p className="text-xs text-muted mb-4">{member.credentials}</p>
                <p className="text-sm text-muted leading-relaxed mb-5">{member.bio}</p>
                <Link
                  href="/book"
                  className="inline-flex items-center bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 btn-press"
                >
                  Book with {member.name.split(' ')[1]}
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  )
}
