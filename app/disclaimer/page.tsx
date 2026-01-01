import Link from "next/link"
import { AlertTriangle, FileWarning, Stethoscope, Phone } from "lucide-react"

export default function MedicalDisclaimerPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link href="/" className="text-sm text-medical-blue hover:underline">
            ← Back to Home
          </Link>
          <h1 className="mt-8 text-4xl font-bold text-gray-900">Medical Disclaimer</h1>
          <p className="mt-4 text-sm text-gray-500">Last updated: January 1, 2026</p>
        </div>

        <div className="prose prose-blue max-w-none">
          <div className="mb-8 rounded-lg border-2 border-red-500 bg-red-50 p-6">
            <div className="flex gap-3">
              <AlertTriangle className="h-8 w-8 flex-shrink-0 text-red-600" />
              <div>
                <h3 className="text-lg font-bold text-red-900">CRITICAL MEDICAL DISCLAIMER</h3>
                <p className="mt-2 text-sm font-semibold text-red-800">READ THIS CAREFULLY BEFORE USING OUR SERVICES</p>
                <p className="mt-2 text-sm text-red-700">
                  HealthIntel is NOT a substitute for professional medical advice, diagnosis, or treatment. Always seek
                  the advice of your physician or other qualified health provider with any questions you may have
                  regarding a medical condition.
                </p>
              </div>
            </div>
          </div>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <FileWarning className="h-6 w-6 text-amber-500" />
              General Disclaimer
            </h2>
            <div className="space-y-4 text-gray-600">
              <p>
                The information provided by HealthIntel (the "Platform," "we," "us," or "our") on our website and mobile
                application is for general informational and educational purposes only. All information on the Platform
                is provided in good faith; however, we make no representation or warranty of any kind, express or
                implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any
                information on the Platform.
              </p>
              <div className="rounded-lg border-2 border-amber-500 bg-amber-50 p-6">
                <h4 className="font-bold text-gray-900">IMPORTANT:</h4>
                <p className="mt-2 text-sm font-semibold text-gray-800">
                  UNDER NO CIRCUMSTANCES SHALL WE HAVE ANY LIABILITY TO YOU FOR ANY LOSS OR DAMAGE OF ANY KIND INCURRED
                  AS A RESULT OF THE USE OF THE PLATFORM OR RELIANCE ON ANY INFORMATION PROVIDED ON THE PLATFORM. YOUR
                  USE OF THE PLATFORM AND YOUR RELIANCE ON ANY INFORMATION ON THE PLATFORM IS SOLELY AT YOUR OWN RISK.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Stethoscope className="h-6 w-6 text-medical-blue" />
              Not Professional Medical Advice
            </h2>
            <div className="space-y-4 text-gray-600">
              <p className="font-semibold text-gray-900">
                The Platform provides AI-powered health assessments, disease risk predictions, and informational
                content. However, these services do NOT constitute:
              </p>
              <ul className="space-y-2">
                <li>• Professional medical advice, diagnosis, or treatment</li>
                <li>• A substitute for consultation with qualified healthcare professionals</li>
                <li>• Medical opinions or recommendations specific to your condition</li>
                <li>• A doctor-patient relationship between you and HealthIntel</li>
                <li>• Emergency medical services or crisis intervention</li>
              </ul>
              <div className="mt-4 rounded-lg border border-red-500 bg-red-50 p-4">
                <p className="text-sm font-semibold text-red-800">
                  ⚠️ Our AI assessments are algorithmic predictions based on statistical models and should NEVER be used
                  as the sole basis for medical decisions.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">AI-Generated Content Limitations</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Our disease detection and risk assessment features use artificial intelligence and machine learning
                algorithms. While we strive for accuracy, you should be aware of the following limitations:
              </p>
              <div className="space-y-3">
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Accuracy Limitations</h4>
                  <p className="mt-1 text-sm">
                    AI models are not 100% accurate and may produce false positives or false negatives. Results should
                    be validated by healthcare professionals.
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Training Data Bias</h4>
                  <p className="mt-1 text-sm">
                    AI models are trained on historical data which may not represent all populations equally. Results
                    may vary based on demographics.
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Incomplete Information</h4>
                  <p className="mt-1 text-sm">
                    AI assessments are based solely on information you provide and cannot access your complete medical
                    history or conduct physical examinations.
                  </p>
                </div>
                <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                  <h4 className="font-semibold text-gray-800">Algorithm Updates</h4>
                  <p className="mt-1 text-sm">
                    Our AI models are continuously updated, which may result in different predictions over time for the
                    same inputs.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">No Doctor-Patient Relationship</h2>
            <p className="text-gray-600">
              Use of the Platform does not create a doctor-patient relationship between you and HealthIntel, our
              employees, contractors, or any healthcare providers listed on the Platform. The physician matching service
              connects you with independent healthcare professionals, but we do not provide medical care ourselves.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 flex items-center gap-2 text-2xl font-semibold text-gray-900">
              <Phone className="h-6 w-6 text-red-600" />
              Emergency Situations
            </h2>
            <div className="rounded-lg border-2 border-red-600 bg-red-50 p-6">
              <h3 className="font-bold text-red-900">IF YOU ARE EXPERIENCING A MEDICAL EMERGENCY:</h3>
              <ul className="mt-3 space-y-2 text-sm font-semibold text-red-800">
                <li>✓ DO NOT use this Platform for emergency medical needs</li>
                <li>✓ CALL 911 (US) or your local emergency number immediately</li>
                <li>✓ GO to the nearest emergency room</li>
                <li>✓ CONTACT your healthcare provider right away</li>
              </ul>
              <p className="mt-4 text-sm text-red-700">
                Examples of emergencies include but are not limited to: chest pain, difficulty breathing, severe
                bleeding, loss of consciousness, suspected stroke, severe allergic reactions, or thoughts of self-harm.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Always Consult Healthcare Professionals</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Before making any healthcare decisions or taking any actions based on information from the Platform, you
                should:
              </p>
              <ul className="space-y-2">
                <li>• Consult with a qualified physician or healthcare provider</li>
                <li>• Never disregard professional medical advice because of information on our Platform</li>
                <li>• Never delay seeking medical care because of information on our Platform</li>
                <li>
                  • Inform your healthcare provider about any information or recommendations you receive from our
                  Platform
                </li>
                <li>• Verify any medical information with multiple credible sources</li>
              </ul>
              <p className="mt-4 font-semibold text-gray-900">
                If you have or suspect you have a health problem, you should consult a healthcare provider immediately.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Third-Party Content & Links</h2>
            <p className="text-gray-600">
              The Platform may contain links to third-party websites, health journals, and medical information
              resources. We do not endorse or assume responsibility for any third-party content, products, services, or
              websites. Always verify medical information from multiple credible sources.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Medication & Treatment Information</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Any information about medications, treatments, or therapies provided on the Platform is for educational
                purposes only. You should:
              </p>
              <ul className="space-y-2">
                <li>• NEVER start, stop, or change medications without consulting your physician</li>
                <li>• NEVER substitute our information for your doctor's medical advice</li>
                <li>• ALWAYS read medication labels and package inserts</li>
                <li>• ALWAYS inform your healthcare provider of all medications and supplements you take</li>
                <li>• BE AWARE of potential drug interactions and side effects</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Results & Outcomes Disclaimer</h2>
            <p className="text-gray-600">
              Individual results and health outcomes vary. Testimonials, case studies, and examples on the Platform are
              not guarantees of specific results. Your individual circumstances, medical history, genetics, and many
              other factors influence health outcomes.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Insurance & Mediclaim Information</h2>
            <p className="text-gray-600">
              Information about insurance coverage and mediclaim provided on the Platform is general in nature and may
              not apply to your specific policy. Always verify coverage details, benefits, and requirements directly
              with your insurance provider before making healthcare decisions.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">International Users</h2>
            <p className="text-gray-600">
              The Platform provides information based on U.S. healthcare standards and practices. If you are accessing
              the Platform from outside the United States, be aware that medical recommendations, treatment protocols,
              and medication availability may differ in your country. Always consult local healthcare providers and
              follow local medical regulations.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">Updates & Changes</h2>
            <p className="text-gray-600">
              Medical knowledge and best practices evolve constantly. While we strive to keep information current, we
              cannot guarantee that all content on the Platform reflects the latest medical research or clinical
              guidelines. Medical information on the Platform should not be considered up-to-date indefinitely.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">User Responsibility</h2>
            <div className="space-y-4 text-gray-600">
              <p className="font-semibold text-gray-900">By using the Platform, you acknowledge and agree that:</p>
              <ul className="space-y-2">
                <li>• You are responsible for your own health and medical decisions</li>
                <li>• You will seek professional medical advice for any health concerns</li>
                <li>• You will not rely solely on Platform information for medical decisions</li>
                <li>• You understand the limitations of AI-generated health assessments</li>
                <li>• You will verify medical information from multiple credible sources</li>
                <li>• You assume all risks associated with using the Platform</li>
              </ul>
            </div>
          </section>

          <div className="mt-12 space-y-6">
            <div className="rounded-lg border-2 border-red-500 bg-red-50 p-6">
              <div className="flex gap-3">
                <AlertTriangle className="h-6 w-6 flex-shrink-0 text-red-600" />
                <div>
                  <h3 className="font-bold text-red-900">Final Reminder</h3>
                  <p className="mt-2 text-sm text-red-800">
                    This Platform is a tool to support your health journey, not replace professional medical care. Your
                    health and safety are paramount. When in doubt, always consult a qualified healthcare provider.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-6">
              <h3 className="font-semibold text-gray-900">Questions About This Disclaimer?</h3>
              <p className="mt-2 text-sm text-gray-600">
                If you have questions about this Medical Disclaimer, contact us at:
              </p>
              <p className="mt-2 text-sm text-gray-700">
                Email:{" "}
                <a href="mailto:legal@healthintel.com" className="text-medical-blue hover:underline">
                  legal@healthintel.com
                </a>
                <br />
                Phone: +1 (555) 123-4567
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
