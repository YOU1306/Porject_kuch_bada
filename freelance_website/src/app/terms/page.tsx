import { siteConfig } from '@/lib/config'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: `Terms of Service | ${siteConfig.name}`,
  description: `Terms and conditions for using ${siteConfig.name} website and services.`,
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f9fa] to-white py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-[#0D1B2A] mb-8">Terms of Service</h1>
        <p className="text-[#1B4F72] mb-8">Last updated: {new Date().toLocaleDateString('en-AU')}</p>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">1. Acceptance of Terms</h2>
            <p className="text-[#415A77] mb-4">
              By accessing and using the website and services of {siteConfig.name} (&ldquo;we,&rdquo; 
              &ldquo;our,&rdquo; or &ldquo;us&rdquo;), you agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our website or services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">2. Medical Disclaimer</h2>
            <p className="text-[#415A77] mb-4">
              <strong>Important:</strong> The information provided on this website is for general 
              educational purposes only and is not intended as medical advice.
            </p>
            <ul className="list-disc pl-6 text-[#415A77] mb-4 space-y-2">
              <li>Always consult with a qualified healthcare provider before starting any exercise program</li>
              <li>Never disregard professional medical advice because of information you have read on this website</li>
              <li>Our AI chat assistant provides general information only and should not be relied upon for medical decisions</li>
              <li>In case of emergency, call 000 (Australia) or visit your nearest emergency department</li>
            </ul>
            <p className="text-[#415A77]">
              Exercise Physiology services are provided by accredited professionals in accordance 
              with ESSA (Exercise & Sports Science Australia) standards.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">3. Services</h2>
            <p className="text-[#415A77] mb-4">We provide the following services:</p>
            <ul className="list-disc pl-6 text-[#415A77] mb-4 space-y-2">
              <li>Exercise physiology consultations and treatment</li>
              <li>Chronic disease management programs</li>
              <li>NDIS support services</li>
              <li>Workers compensation rehabilitation</li>
              <li>Sports injury rehabilitation</li>
              <li>Women&apos;s health exercise programs</li>
            </ul>
            <p className="text-[#415A77]">
              All services are subject to availability and may require appropriate referrals 
              or assessments.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">4. Appointments and Cancellations</h2>
            <p className="text-[#415A77] mb-4">
              We require 24 hours notice for appointment cancellations or rescheduling. 
              Late cancellations or no-shows may be subject to a cancellation fee.
            </p>
            <p className="text-[#415A77]">
              We reserve the right to charge for missed appointments in accordance with our 
              cancellation policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">5. Fees and Payment</h2>
            <p className="text-[#415A77] mb-4">
              Fees for our services are available upon request. We accept:
            </p>
            <ul className="list-disc pl-6 text-[#415A77] mb-4 space-y-2">
              <li>Medicare rebates (with valid referral)</li>
              <li>Private health insurance (fund dependent)</li>
              <li>NDIS funding (for registered participants)</li>
              <li>Workers compensation claims</li>
              <li>Self-payment (cash, credit card, EFTPOS)</li>
            </ul>
            <p className="text-[#415A77]">
              Payment is required at the time of service unless otherwise arranged. 
              We provide receipts for insurance and tax purposes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">6. Opening Special Offer</h2>
            <p className="text-[#415A77]">
              Our {siteConfig.openingSpecial.discount}% off opening special is available for 
              initial consultations only, subject to availability and terms. This offer cannot 
              be combined with other discounts or offers unless specified.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">7. Intellectual Property</h2>
            <p className="text-[#415A77]">
              All content on this website, including text, graphics, logos, and images, 
              is the property of {siteConfig.name} or its content suppliers and is protected 
              by Australian and international copyright laws. You may not reproduce, modify, 
              or distribute this content without our prior written consent.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">8. Website Use</h2>
            <p className="text-[#415A77] mb-4">You agree not to:</p>
            <ul className="list-disc pl-6 text-[#415A77] space-y-2">
              <li>Use our website for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with the proper working of the website</li>
              <li>Submit false or misleading information through our forms</li>
              <li>Use automated systems to access our website without permission</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">9. Limitation of Liability</h2>
            <p className="text-[#415A77] mb-4">
              To the maximum extent permitted by law, {siteConfig.name} shall not be liable 
              for any indirect, incidental, special, consequential, or punitive damages arising 
              from your use of our website or services.
            </p>
            <p className="text-[#415A77]">
              This does not affect your rights under Australian Consumer Law, which cannot 
              be excluded.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">10. Indemnification</h2>
            <p className="text-[#415A77]">
              You agree to indemnify and hold harmless {siteConfig.name}, its employees, 
              and affiliates from any claims, damages, or expenses arising from your use of 
              our website or services or your violation of these terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">11. Governing Law</h2>
            <p className="text-[#415A77]">
              These Terms of Service are governed by the laws of New South Wales, Australia. 
              Any disputes arising under these terms shall be subject to the exclusive 
              jurisdiction of the courts of New South Wales.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">12. Changes to Terms</h2>
            <p className="text-[#415A77]">
              We reserve the right to modify these terms at any time. Changes will be 
              effective immediately upon posting to the website. Your continued use of 
              our services after any changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">13. Contact Information</h2>
            <p className="text-[#415A77] mb-4">
              If you have any questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <p className="text-[#415A77]"><strong>{siteConfig.name}</strong></p>
              <p className="text-[#415A77]">Email: {siteConfig.email}</p>
              <p className="text-[#415A77]">Phone: {siteConfig.phone}</p>
              <p className="text-[#415A77]">Address: {siteConfig.locations.cranebrook.address}, {siteConfig.locations.cranebrook.suburb} NSW {siteConfig.locations.cranebrook.postcode}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
