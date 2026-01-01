import Link from "next/link"
import { FileText, AlertTriangle, CheckCircle } from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link href="/" className="text-sm text-medical-blue hover:underline">
            ← Back to Home
          </Link>
          <h1 className="mt-8 text-4xl font-bold text-gray-900">Terms of Service</h1>
          <p className="mt-4 text-sm text-gray-500">Last updated: January 1, 2026</p>
        </div>

        <div className="prose prose-blue max-w-none">
          <div className="mb-8 rounded-lg border border-gray-200 bg-blue-50 p-6">
            <div className="flex gap-3">
              <FileText className="h-6 w-6 flex-shrink-0 text-medical-blue" />
              <p className="text-sm text-gray-700">
                Please read these Terms of Service carefully before using our healthcare intelligence platform. By
                accessing or using our services, you agree to be bound by these terms.
              </p>
            </div>
          </div>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">1. Acceptance of Terms</h2>
            <p className="text-gray-600">
              By creating an account or using HealthIntel services, you acknowledge that you have read, understood, and
              agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms,
              you may not access or use our services.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">2. Description of Services</h2>
            <div className="space-y-3 text-gray-600">
              <p>HealthIntel provides the following services:</p>
              <ul className="space-y-2">
                <li>
                  • <strong>Disease Detection:</strong> AI-powered risk assessment for 25+ common diseases
                </li>
                <li>
                  • <strong>Body Systems Analysis:</strong> Comprehensive health insights across 9 body systems
                </li>
                <li>
                  • <strong>Physician Matching:</strong> Connect with qualified healthcare providers
                </li>
                <li>
                  • <strong>Health Journals:</strong> Evidence-based medical information and resources
                </li>
                <li>
                  • <strong>Mediclaim Consultation:</strong> Insurance and claims assistance
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <AlertTriangle className="h-6 w-6 text-amber-500" />
              3. Medical Disclaimer
            </h2>
            <div className="rounded-lg border-2 border-amber-500 bg-amber-50 p-6">
              <p className="font-semibold text-gray-900">IMPORTANT: NOT A SUBSTITUTE FOR PROFESSIONAL MEDICAL ADVICE</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-700">
                <li>• Our services provide informational content and risk assessments only</li>
                <li>• We do NOT provide medical diagnoses, treatment, or professional medical advice</li>
                <li>• Always consult a qualified healthcare professional for medical decisions</li>
                <li>• In case of emergency, call emergency services immediately (911 in US)</li>
                <li>• Results are AI-generated and may not be 100% accurate</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">4. User Eligibility</h2>
            <p className="text-gray-600">
              You must be at least 18 years old to use our services. By using HealthIntel, you represent and warrant
              that you meet this age requirement. For users between 13-17, parental or guardian consent is required.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">5. Account Responsibilities</h2>
            <div className="space-y-3 text-gray-600">
              <p>When you create an account, you agree to:</p>
              <ul className="space-y-2">
                <li>• Provide accurate, current, and complete information</li>
                <li>• Maintain the security of your password and account</li>
                <li>• Notify us immediately of any unauthorized access</li>
                <li>• Accept responsibility for all activities under your account</li>
                <li>• Not share your account credentials with others</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">6. Acceptable Use Policy</h2>
            <div className="space-y-3 text-gray-600">
              <p>You agree NOT to:</p>
              <ul className="space-y-2">
                <li>• Use the service for any illegal or unauthorized purpose</li>
                <li>• Violate any laws or regulations in your jurisdiction</li>
                <li>• Infringe upon intellectual property rights</li>
                <li>• Upload malicious code, viruses, or harmful content</li>
                <li>• Attempt to gain unauthorized access to our systems</li>
                <li>• Scrape, copy, or reverse engineer our platform</li>
                <li>• Harass, abuse, or harm other users or healthcare providers</li>
                <li>• Impersonate any person or entity</li>
                <li>• Submit false or misleading health information</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">7. Intellectual Property</h2>
            <p className="text-gray-600">
              All content, features, and functionality on HealthIntel are owned by us and protected by copyright,
              trademark, and other intellectual property laws. You may not copy, modify, distribute, or create
              derivative works without our express written permission.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">8. Payment Terms</h2>
            <div className="space-y-3 text-gray-600">
              <p>For paid services:</p>
              <ul className="space-y-2">
                <li>• Fees are charged based on your selected plan</li>
                <li>• All fees are non-refundable unless required by law</li>
                <li>• Subscription auto-renews unless cancelled</li>
                <li>• We reserve the right to change pricing with 30 days notice</li>
                <li>• Failed payments may result in service suspension</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">9. Privacy & Data Protection</h2>
            <p className="text-gray-600">
              Your use of our services is also governed by our{" "}
              <Link href="/privacy" className="text-medical-blue hover:underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/hipaa" className="text-medical-blue hover:underline">
                HIPAA Compliance Statement
              </Link>
              . We are committed to protecting your health information in accordance with all applicable laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">10. Limitation of Liability</h2>
            <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
              <p className="text-sm text-gray-700">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, HEALTHINTEL SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
                SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR OTHER INTANGIBLE
                LOSSES, RESULTING FROM YOUR USE OF OUR SERVICES. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU
                PAID US IN THE PAST 12 MONTHS.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">11. Indemnification</h2>
            <p className="text-gray-600">
              You agree to indemnify and hold harmless HealthIntel, its affiliates, and their respective officers,
              directors, employees, and agents from any claims, damages, losses, liabilities, and expenses arising from
              your use of our services or violation of these terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">12. Termination</h2>
            <p className="text-gray-600">
              We reserve the right to suspend or terminate your account at any time for violation of these terms or for
              any other reason at our sole discretion. You may terminate your account at any time by contacting support.
              Upon termination, your right to use the services will immediately cease.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">13. Changes to Terms</h2>
            <p className="text-gray-600">
              We may modify these Terms of Service at any time. We will provide notice of material changes via email or
              platform notification. Your continued use after changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">14. Governing Law & Dispute Resolution</h2>
            <p className="text-gray-600">
              These Terms are governed by the laws of [Your Jurisdiction]. Any disputes shall be resolved through
              binding arbitration in accordance with [Arbitration Rules], except where prohibited by law. You waive any
              right to a jury trial or class action.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">15. Contact Information</h2>
            <p className="text-gray-600">For questions about these Terms of Service, contact us at:</p>
            <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
              <p>
                <strong>HealthIntel, Inc.</strong>
              </p>
              <p>123 Medical Plaza, Suite 500</p>
              <p>San Francisco, CA 94105</p>
              <p>
                Email:{" "}
                <a href="mailto:legal@healthintel.com" className="text-medical-blue hover:underline">
                  legal@healthintel.com
                </a>
              </p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </section>

          <div className="mt-12 rounded-lg border-2 border-medical-blue bg-blue-50 p-6">
            <div className="flex gap-3">
              <CheckCircle className="h-6 w-6 flex-shrink-0 text-medical-blue" />
              <div>
                <h3 className="font-semibold text-gray-900">By using HealthIntel, you acknowledge:</h3>
                <ul className="mt-2 space-y-1 text-sm text-gray-600">
                  <li>✓ You have read and understood these Terms of Service</li>
                  <li>✓ You agree to be bound by these terms and our Privacy Policy</li>
                  <li>✓ You understand this is not a substitute for professional medical advice</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
