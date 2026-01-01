"use client"

import { useState, useEffect } from "react"
import { Activity, Heart, Stethoscope, FileText } from "lucide-react"
import Image from "next/image"

const features = [
  {
    id: 1,
    icon: Activity,
    title: "AI Risk Assessment",
    description: "Advanced algorithms analyze your health data to identify potential risks across 25 conditions",
    image: "/product-risk-assessment.jpg",
  },
  {
    id: 2,
    icon: Heart,
    title: "Body System Analysis",
    description: "Comprehensive insights into all major body systems with personalized recommendations",
    image: "/product-body-systems.jpg",
  },
  {
    id: 3,
    icon: Stethoscope,
    title: "Doctor Matching",
    description: "Smart physician finder connects you with the right specialists based on your needs",
    image: "/product-doctor-matching.jpg",
  },
  {
    id: 4,
    icon: FileText,
    title: "Health Journals",
    description: "Access evidence-based articles and stay informed with the latest medical research",
    image: "/product-journals.jpg",
  },
]

export function ProductGlimpse() {
  const [activeFeature, setActiveFeature] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Powerful Features at Your Fingertips
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore how our platform transforms healthcare access and understanding
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Feature Cards */}
            <div className="space-y-3">
              {features.map((feature, index) => {
                const Icon = feature.icon
                const isActive = activeFeature === index
                return (
                  <button
                    key={feature.id}
                    onClick={() => setActiveFeature(index)}
                    className={`w-full text-left p-5 rounded-xl transition-all border ${
                      isActive
                        ? "bg-white border-medical-primary shadow-md"
                        : "bg-white border-border hover:border-medical-primary/30 hover:shadow-sm"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-2.5 rounded-lg transition-colors ${
                          isActive ? "bg-medical-primary text-white" : "bg-medical-primary/10 text-medical-primary"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold mb-1 ${isActive ? "text-medical-primary" : "text-foreground"}`}>
                          {feature.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Image Widget */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100 border border-border shadow-lg">
              {features.map((feature, index) => (
                <div
                  key={feature.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    activeFeature === index ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Image
                    src={feature.image || "/placeholder.svg"}
                    alt={feature.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}
              {/* Progress Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      activeFeature === index ? "w-8 bg-white" : "w-1.5 bg-white/50"
                    }`}
                    aria-label={`Go to feature ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
