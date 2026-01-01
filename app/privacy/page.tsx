import Link from "next/link"
import { Shield, Lock, Eye, Database, AlertCircle } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link href="/" className="text-sm text-medical-blue hover:underline">
            ← Back to Home
          </Link>
          <h1 className="mt-8 text-4xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="mt-4 text-sm text-gray-500">Last updated: January 1, 2026</p>
        </div>

        <div className="prose prose-blue max-w-none">
          <div className="mb-8 rounded-lg border border-gray-200 bg-blue-50 p-6">
            <div className="flex gap-3">
              <Shield className="h-6 w-6 flex-shrink-0 text-medical-blue" />
              <p className="text-sm text-gray-700">
                Your privacy is critically important to us. This policy explains how we collect, use, protect, and share
                your personal health information in compliance with HIPAA and other applicable regulations.
              </p>
            </div>
          </div>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Database className="h-6 w-6 text-medical-blue" />
              Information We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Personal Health Information (PHI)</h3>
                <ul className="mt-2 space-y-2 text-gray-600">
                  <li>• Medical history, symptoms, and health assessments</li>
                  <li>• Disease risk profiles and health scores</li>
                  <li>• Treatment preferences and care plans</li>
                  <li>• Insurance and mediclaim information</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Identifying Information</h3>
                <ul className="mt-2 space-y-2 text-gray-600">
                  <li>• Name, email address, phone number</li>
                  <li>• Date of birth, gender, and demographic data</li>
                  <li>• Location data for physician matching</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Technical Information</h3>
                <ul className="mt-2 space-y-2 text-gray-600">
                  <li>• IP address, browser type, device information</li>
                  <li>• Usage patterns and feature interactions</li>
                  <li>• Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Eye className="h-6 w-6 text-medical-blue" />
              How We Use Your Information
            </h2>
            <div className="space-y-3 text-gray-600">
              <p>
                <strong>Primary Uses:</strong>
              </p>
              <ul className="space-y-2">
                <li>• Provide disease detection and risk assessment services</li>
                <li>• Match you with appropriate healthcare providers</li>
                <li>• Deliver personalized health recommendations</li>
                <li>• Process mediclaim consultations and insurance queries</li>
                <li>• Send health alerts and educational content</li>
              </ul>
              <p className="mt-4">
                <strong>Secondary Uses:</strong>
              </p>
              <ul className="space-y-2">
                <li>• Improve our AI models and diagnostic accuracy</li>
                <li>• Conduct research and analytics (de-identified data only)</li>
                <li>• Comply with legal and regulatory requirements</li>
                <li>• Detect and prevent fraud or security incidents</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Lock className="h-6 w-6 text-medical-blue" />
              Data Protection & Security
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We implement industry-leading security measures to protect your health information:</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Encryption</h4>
                  <p className="mt-1 text-sm">AES-256 encryption at rest, TLS 1.3 in transit</p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Access Controls</h4>
                  <p className="mt-1 text-sm">Role-based access, multi-factor authentication</p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Monitoring</h4>
                  <p className="mt-1 text-sm">24/7 security monitoring and incident response</p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Auditing</h4>
                  <p className="mt-1 text-sm">Regular security audits and penetration testing</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Information Sharing</h2>
            <div className="space-y-3 text-gray-600">
              <p>We only share your information in the following circumstances:</p>
              <ul className="space-y-2">
                <li>
                  • <strong>With Your Consent:</strong> When you explicitly authorize sharing with healthcare providers
                </li>
                <li>
                  • <strong>Service Providers:</strong> Trusted partners who assist in operations (under strict
                  agreements)
                </li>
                <li>
                  • <strong>Legal Obligations:</strong> When required by law, court order, or regulatory authority
                </li>
                <li>
                  • <strong>Emergency Situations:</strong> To prevent serious harm to you or others
                </li>
              </ul>
              <p className="mt-4">
                <strong>We NEVER:</strong>
              </p>
              <ul className="space-y-2">
                <li>• Sell your personal health information to third parties</li>
                <li>• Share identifiable data for marketing without consent</li>
                <li>• Use your data for purposes beyond what you've authorized</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Your Rights</h2>
            <div className="space-y-3 text-gray-600">
              <p>Under HIPAA and other privacy laws, you have the right to:</p>
              <ul className="space-y-2">
                <li>
                  • <strong>Access:</strong> Request a copy of your health information
                </li>
                <li>
                  • <strong>Correction:</strong> Request amendments to inaccurate data
                </li>
                <li>
                  • <strong>Restriction:</strong> Limit how we use or share your information
                </li>
                <li>
                  • <strong>Accounting:</strong> Receive a log of disclosures
                </li>
                <li>
                  • <strong>Confidential Communication:</strong> Request communications via specific methods
                </li>
                <li>
                  • <strong>Deletion:</strong> Request deletion of your data (subject to legal requirements)
                </li>
              </ul>
              <p className="mt-4">
                To exercise these rights, contact us at{" "}
                <a href="mailto:privacy@healthintel.com" className="text-medical-blue hover:underline">
                  privacy@healthintel.com
                </a>
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Data Retention</h2>
            <p className="text-gray-600">
              We retain your information only as long as necessary to provide services and comply with legal
              obligations. Medical records are typically retained for 7 years from the last interaction, or as required
              by applicable law. You may request earlier deletion subject to legal and operational requirements.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Children's Privacy</h2>
            <p className="text-gray-600">
              Our services are not directed to children under 13. We do not knowingly collect personal information from
              children. If you believe we have inadvertently collected such data, please contact us immediately for
              removal.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">International Data Transfers</h2>
            <p className="text-gray-600">
              Your information may be transferred to and processed in countries other than your country of residence. We
              ensure appropriate safeguards are in place, including Standard Contractual Clauses and adequacy decisions,
              to protect your data in compliance with applicable laws.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Changes to This Policy</h2>
            <p className="text-gray-600">
              We may update this Privacy Policy periodically. We will notify you of material changes via email or
              prominent notice on our platform. Continued use after changes constitutes acceptance of the updated
              policy.
            </p>
          </section>

          <div className="mt-12 rounded-lg border-2 border-medical-blue bg-blue-50 p-6">
            <div className="flex gap-3">
              <AlertCircle className="h-6 w-6 flex-shrink-0 text-medical-blue" />
              <div>
                <h3 className="font-semibold text-gray-900">Questions or Concerns?</h3>
                <p className="mt-2 text-sm text-gray-600">
                  If you have questions about this Privacy Policy or our data practices, please contact our Privacy
                  Officer at{" "}
                  <a href="mailto:privacy@healthintel.com" className="text-medical-blue hover:underline">
                    privacy@healthintel.com
                  </a>{" "}
                  or call +1 (555) 123-4567.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
