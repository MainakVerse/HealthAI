"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "Is this a diagnostic tool?",
    answer:
      "No, this platform provides non-diagnostic risk assessments and health information only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult qualified healthcare providers for medical concerns.",
  },
  {
    id: 2,
    question: "How is my health data protected?",
    answer:
      "We are HIPAA compliant and employ industry-standard encryption for all data transmission and storage. Your health information is never shared with third parties without explicit consent. We follow strict privacy protocols to ensure your data security.",
  },
  {
    id: 3,
    question: "How accurate are the AI risk assessments?",
    answer:
      "Our AI algorithms are trained on extensive medical datasets and validated by healthcare professionals. However, they provide risk indicators, not diagnoses. Accuracy varies by condition and individual factors. Always verify findings with a qualified physician.",
  },
  {
    id: 4,
    question: "Can I use this platform to replace doctor visits?",
    answer:
      "Absolutely not. This platform is designed to complement, not replace, professional medical care. Use it to become better informed about health topics, identify potential risks early, and facilitate more productive conversations with your healthcare providers.",
  },
  {
    id: 5,
    question: "What conditions can be assessed?",
    answer:
      "Our platform covers 25 common health conditions across cardiovascular, metabolic, respiratory, mental health, and other major categories. Each assessment considers multiple risk factors including lifestyle, family history, and symptoms.",
  },
  {
    id: 6,
    question: "How do I find a doctor through the platform?",
    answer:
      "Our physician finder allows you to search by specialty, location, ratings, and availability. You can view detailed profiles, read patient reviews, and get contact information to schedule appointments directly with healthcare providers.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Everything you need to know about our platform</p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="bg-white rounded-xl border border-border overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-neutral-50 transition-colors"
                >
                  <span className="font-semibold text-foreground">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all ${
                    openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-5 text-muted-foreground text-pretty">{faq.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
