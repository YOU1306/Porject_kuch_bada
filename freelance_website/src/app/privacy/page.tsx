import { siteConfig } from '@/lib/config'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `Our privacy policy explains how ${siteConfig.name} collects, uses, and protects your personal information.`,
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f8f9fa] to-white py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-[#0D1B2A] mb-8">Privacy Policy</h1>
        <p className="text-[#1B4F72] mb-8">Last updated: {new Date().toLocaleDateString('en-AU')}</p>
        
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">1. Introduction</h2>
            <p className="text-[#415A77] mb-4">
              {siteConfig.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. 
              This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information 
              when you visit our website or use our services.
            </p>
            <p className="text-[#415A77]">
              By using our services, you consent to the data practices described in this policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">2. Information We Collect</h2>
            <h3 className="text-xl font-medium text-[#1B4F72] mb-2">Personal Information</h3>
            <p className="text-[#415A77] mb-4">
              We may collect personal information that you voluntarily provide to us, including:
            </p>
            <ul className="list-disc pl-6 text-[#415A77] mb-4 space-y-2">
              <li>Name and contact details (email address, phone number)</li>
              <li>Health-related information relevant to your treatment (with your consent)</li>
              <li>Medicare, NDIS, or private health insurance details</li>
              <li>Referral information from your GP or other healthcare providers</li>
              <li>Appointment and treatment history</li>
            </ul>
            
            <h3 className="text-xl font-medium text-[#1B4F72] mb-2">Automatically Collected Information</h3>
            <p className="text-[#415A77]">
              When you visit our website, we may automatically collect certain information about your device, 
              including your IP address, browser type, and pages visited. This helps us improve our services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">3. How We Use Your Information</h2>
            <p className="text-[#415A77] mb-4">We use your personal information to:</p>
            <ul className="list-disc pl-6 text-[#415A77] space-y-2">
              <li>Provide exercise physiology services and treatment</li>
              <li>Communicate with you about appointments and care</li>
              <li>Process Medicare, NDIS, and insurance claims</li>
              <li>Send appointment reminders and health-related information</li>
              <li>Maintain accurate health records</li>
              <li>Comply with legal and regulatory requirements</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">4. Health Information Privacy</h2>
            <p className="text-[#415A77] mb-4">
              As an allied health provider, we are bound by the Australian Privacy Principles (APPs) under the 
              Privacy Act 1988 and applicable state health privacy legislation.
            </p>
            <p className="text-[#415A77]">
              Your health information is treated with the highest level of confidentiality and security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">5. Data Security</h2>
            <p className="text-[#415A77]">
              We implement appropriate technical and organizational measures to protect your personal information 
              against unauthorized access, alteration, disclosure, or destruction. This includes secure storage, 
              encryption, and access controls.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">6. Third-Party Disclosures</h2>
            <p className="text-[#415A77] mb-4">We may share your information with:</p>
            <ul className="list-disc pl-6 text-[#415A77] space-y-2">
              <li>Your referring GP or healthcare team (with your consent)</li>
              <li>Medicare and health insurance providers for claim processing</li>
              <li>NDIS (if you are an NDIS participant)</li>
              <li>Payment processors for billing purposes</li>
              <li>Service providers who assist with our operations (under strict confidentiality agreements)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">7. Your Rights</h2>
            <p className="text-[#415A77] mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 text-[#415A77] space-y-2">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information (subject to legal requirements)</li>
              <li>Opt-out of marketing communications</li>
              <li>Withdraw consent for certain uses of your health information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">8. Cookies and Analytics</h2>
            <p className="text-[#415A77]">
              Our website uses cookies and analytics tools to improve user experience. You can control cookie 
              settings through your browser preferences.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">9. Contact Us</h2>
            <p className="text-[#415A77] mb-4">
              If you have any questions about this Privacy Policy or wish to exercise your privacy rights, 
              please contact us:
            </p>
            <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
              <p className="text-[#415A77]"><strong>{siteConfig.name}</strong></p>
              <p className="text-[#415A77]">Email: {siteConfig.email}</p>
              <p className="text-[#415A77]">Phone: {siteConfig.phone}</p>
              <p className="text-[#415A77]">Address: {siteConfig.locations.cranebrook.address}, {siteConfig.locations.cranebrook.suburb} NSW {siteConfig.locations.cranebrook.postcode}</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[#0D1B2A] mb-4">10. Changes to This Policy</h2>
            <p className="text-[#415A77]">
              We may update this Privacy Policy from time to time. We will notify you of any material changes 
              by posting the new policy on this page with an updated effective date.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
