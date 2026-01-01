import Link from "next/link"
import { Shield, Lock, FileCheck, Users, AlertCircle, CheckCircle2 } from "lucide-react"

export default function HIPAACompliancePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link href="/" className="text-sm text-medical-blue hover:underline">
            ← Back to Home
          </Link>
          <h1 className="mt-8 text-4xl font-bold text-gray-900">HIPAA Compliance Statement</h1>
          <p className="mt-4 text-sm text-gray-500">Last updated: January 1, 2026</p>
        </div>

        <div className="prose prose-blue max-w-none">
          <div className="mb-8 rounded-lg border-2 border-medical-blue bg-blue-50 p-6">
            <div className="flex gap-3">
              <Shield className="h-8 w-8 flex-shrink-0 text-medical-blue" />
              <div>
                <h3 className="text-lg font-semibold text-gray-900">HIPAA Compliant Healthcare Platform</h3>
                <p className="mt-2 text-sm text-gray-700">
                  HealthIntel is fully compliant with the Health Insurance Portability and Accountability Act (HIPAA) of
                  1996 and all subsequent amendments. We implement comprehensive safeguards to protect your Protected
                  Health Information (PHI).
                </p>
              </div>
            </div>
          </div>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Overview</h2>
            <p className="text-gray-600">
              HIPAA is a federal law that establishes national standards to protect individuals' medical records and
              personal health information. As a healthcare technology platform that handles Protected Health Information
              (PHI), HealthIntel operates as a HIPAA Business Associate and maintains strict compliance with all HIPAA
              Privacy, Security, and Breach Notification Rules.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Lock className="h-6 w-6 text-medical-blue" />
              HIPAA Security Rule Compliance
            </h2>
            <p className="mb-4 text-gray-600">
              We implement the three types of safeguards required by the HIPAA Security Rule:
            </p>

            <div className="space-y-6">
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">Administrative Safeguards</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Security Management Process:</strong> Risk analysis, risk management, sanction policy, and
                      information system activity review
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Workforce Security:</strong> Authorization and supervision procedures, workforce
                      clearance, and termination procedures
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Security Training:</strong> Mandatory HIPAA training for all employees handling PHI
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Contingency Planning:</strong> Data backup, disaster recovery, and emergency mode
                      operations
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Business Associate Agreements:</strong> Signed BAAs with all third-party vendors
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">Physical Safeguards</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Facility Access Controls:</strong> Secure data centers with 24/7 monitoring and restricted
                      access
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Workstation Security:</strong> Policies for proper workstation use and placement
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Device & Media Controls:</strong> Secure disposal, encryption of portable devices, and
                      media tracking
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-3 text-lg font-semibold text-gray-900">Technical Safeguards</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Access Control:</strong> Unique user identification, emergency access procedures,
                      automatic logoff, and encryption
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Audit Controls:</strong> Comprehensive logging of all PHI access and modifications
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Integrity Controls:</strong> Mechanisms to ensure PHI is not improperly altered or
                      destroyed
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
                    <span>
                      <strong>Transmission Security:</strong> End-to-end encryption for all data in transit using TLS
                      1.3
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <FileCheck className="h-6 w-6 text-medical-blue" />
              HIPAA Privacy Rule Compliance
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>We adhere to the HIPAA Privacy Rule, which establishes standards for the use and disclosure of PHI:</p>
              <ul className="space-y-2">
                <li>
                  • <strong>Minimum Necessary Standard:</strong> We only access and use the minimum amount of PHI
                  necessary for specific purposes
                </li>
                <li>
                  • <strong>Patient Rights:</strong> We support your rights to access, amend, and request restrictions
                  on your health information
                </li>
                <li>
                  • <strong>Notice of Privacy Practices:</strong> Clear communication about how we use and protect PHI
                </li>
                <li>
                  • <strong>Consent & Authorization:</strong> Obtaining proper consent before using PHI beyond
                  treatment, payment, and operations
                </li>
                <li>
                  • <strong>De-identification:</strong> When using data for research or analytics, we properly
                  de-identify PHI per HIPAA standards
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <AlertCircle className="h-6 w-6 text-medical-blue" />
              Breach Notification Procedures
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                In accordance with the HIPAA Breach Notification Rule, we maintain comprehensive breach response
                procedures:
              </p>
              <div className="rounded-lg border border-amber-500 bg-amber-50 p-6">
                <h4 className="font-semibold text-gray-900">Our Breach Response Protocol:</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>
                    1. <strong>Detection & Assessment:</strong> Immediate investigation of any suspected breach
                  </li>
                  <li>
                    2. <strong>Risk Analysis:</strong> Evaluate the probability that PHI has been compromised
                  </li>
                  <li>
                    3. <strong>Notification Timeline:</strong> Notify affected individuals within 60 days if a breach
                    affects 500+ people
                  </li>
                  <li>
                    4. <strong>HHS Notification:</strong> Report breaches to the Department of Health and Human Services
                    as required
                  </li>
                  <li>
                    5. <strong>Media Notice:</strong> Provide media notification for breaches affecting 500+ individuals
                    in a jurisdiction
                  </li>
                  <li>
                    6. <strong>Mitigation:</strong> Take immediate steps to mitigate harm and prevent future breaches
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Users className="h-6 w-6 text-medical-blue" />
              Business Associate Agreements
            </h2>
            <p className="text-gray-600">
              We maintain Business Associate Agreements (BAAs) with all third-party service providers that have access
              to PHI. These agreements ensure that our vendors also maintain HIPAA compliance and implement appropriate
              safeguards. We conduct regular audits of our business associates to verify ongoing compliance.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Technical Implementation</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-800">Encryption Standards</h4>
                <p className="mt-2 text-sm text-gray-600">
                  AES-256 encryption at rest, TLS 1.3 in transit, encrypted backups
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-800">Authentication</h4>
                <p className="mt-2 text-sm text-gray-600">
                  Multi-factor authentication (MFA), strong password requirements, session management
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-800">Access Logs</h4>
                <p className="mt-2 text-sm text-gray-600">
                  Comprehensive audit trails, real-time monitoring, tamper-proof logging
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-800">Data Retention</h4>
                <p className="mt-2 text-sm text-gray-600">
                  7-year retention per HIPAA requirements, secure deletion procedures
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-800">Network Security</h4>
                <p className="mt-2 text-sm text-gray-600">
                  Firewalls, intrusion detection, DDoS protection, regular penetration testing
                </p>
              </div>
              <div className="rounded-lg border border-gray-200 p-4">
                <h4 className="font-semibold text-gray-800">Disaster Recovery</h4>
                <p className="mt-2 text-sm text-gray-600">
                  Automated backups, geo-redundant storage, tested recovery procedures
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Employee Training & Awareness</h2>
            <p className="text-gray-600">
              All HealthIntel employees undergo mandatory HIPAA training upon hire and annually thereafter. Our training
              program covers the Privacy Rule, Security Rule, Breach Notification requirements, and our internal
              policies and procedures. We maintain documentation of all training completion.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Regular Audits & Assessments</h2>
            <div className="space-y-3 text-gray-600">
              <p>We conduct regular security assessments to ensure ongoing compliance:</p>
              <ul className="space-y-2">
                <li>
                  • <strong>Annual Risk Assessments:</strong> Comprehensive evaluation of potential risks to PHI
                </li>
                <li>
                  • <strong>Quarterly Security Reviews:</strong> Internal audits of security controls and procedures
                </li>
                <li>
                  • <strong>Penetration Testing:</strong> Third-party security testing to identify vulnerabilities
                </li>
                <li>
                  • <strong>Business Associate Audits:</strong> Regular review of vendor compliance
                </li>
                <li>
                  • <strong>Compliance Updates:</strong> Monitoring and implementing updates to HIPAA regulations
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Patient Rights Under HIPAA</h2>
            <div className="space-y-3 text-gray-600">
              <p>We support and facilitate all of your HIPAA rights, including:</p>
              <ul className="space-y-2">
                <li>
                  • <strong>Right to Access:</strong> Obtain copies of your health information
                </li>
                <li>
                  • <strong>Right to Amend:</strong> Request corrections to inaccurate information
                </li>
                <li>
                  • <strong>Right to Accounting:</strong> Receive a list of disclosures of your PHI
                </li>
                <li>
                  • <strong>Right to Request Restrictions:</strong> Ask us to limit how we use or share your information
                </li>
                <li>
                  • <strong>Right to Confidential Communications:</strong> Request communications via specific methods
                  or locations
                </li>
                <li>
                  • <strong>Right to Complain:</strong> File a complaint if you believe your privacy rights have been
                  violated
                </li>
              </ul>
              <p className="mt-4">
                To exercise any of these rights, contact our Privacy Officer at{" "}
                <a href="mailto:privacy@healthintel.com" className="text-medical-blue hover:underline">
                  privacy@healthintel.com
                </a>
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Reporting Privacy Concerns</h2>
            <p className="text-gray-600">
              If you believe your privacy rights have been violated or have concerns about our HIPAA compliance, you
              may:
            </p>
            <div className="mt-4 space-y-3 text-gray-600">
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <p className="font-semibold text-gray-900">Contact Our Privacy Officer:</p>
                <p className="mt-1 text-sm">
                  Email:{" "}
                  <a href="mailto:privacy@healthintel.com" className="text-medical-blue hover:underline">
                    privacy@healthintel.com
                  </a>
                </p>
                <p className="text-sm">Phone: +1 (555) 123-4567</p>
              </div>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <p className="font-semibold text-gray-900">File a Complaint with HHS:</p>
                <p className="mt-1 text-sm">Office for Civil Rights (OCR)</p>
                <p className="text-sm">U.S. Department of Health and Human Services</p>
                <p className="text-sm">
                  Website:{" "}
                  <a href="https://www.hhs.gov/hipaa/filing-a-complaint" className="text-medical-blue hover:underline">
                    hhs.gov/hipaa/filing-a-complaint
                  </a>
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              <strong>Note:</strong> There will be no retaliation for filing a complaint.
            </p>
          </section>

          <div className="mt-12 rounded-lg border-2 border-medical-blue bg-blue-50 p-6">
            <div className="flex gap-3">
              <Shield className="h-6 w-6 flex-shrink-0 text-medical-blue" />
              <div>
                <h3 className="font-semibold text-gray-900">Our Commitment to HIPAA Compliance</h3>
                <p className="mt-2 text-sm text-gray-600">
                  HealthIntel is committed to maintaining the highest standards of HIPAA compliance. We continuously
                  monitor regulatory changes, update our policies and procedures, and invest in security technologies to
                  protect your Protected Health Information. Your trust is our top priority.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
