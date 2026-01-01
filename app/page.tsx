import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { ChevronRight, Lock, AlertCircle, Heart, Brain, Activity, Stethoscope, CheckCircle } from "lucide-react"
import Link from "next/link"
import { ProductGlimpse } from "@/components/product-glimpse"
import { FAQ } from "@/components/faq"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function HealthIntelligencePlatform() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-5xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6 text-medical-primary border-medical-primary/20">
              <Lock className="h-3 w-3 mr-1" />
              HIPAA Compliant & Privacy-First
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              AI-Powered Health Risk Detection & Guidance
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto text-pretty">
              Non-diagnostic risk assessment and preventive care guidance. Understand your health risks across 25
              conditions and connect with qualified physicians—all with complete privacy protection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/detection">
                <Button
                  size="lg"
                  className="bg-medical-primary hover:bg-medical-primary-dark text-white w-full sm:w-auto"
                >
                  Check Your Health Risk
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/body-systems">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Explore Health Systems
                </Button>
              </Link>
            </div>
            <p className="text-xs text-muted-foreground mt-6 flex items-center justify-center gap-1">
              <AlertCircle className="h-3 w-3" />
              Not a diagnostic tool. Consult qualified medical professionals for health concerns.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-20 bg-neutral-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-center text-foreground mb-12">
              Healthcare Intelligence Platform
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/detection" className="group">
                <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-medical-primary/30">
                  <div className="p-3 rounded-xl bg-medical-primary/10 w-fit mb-4">
                    <Activity className="h-6 w-6 text-medical-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Disease Detection</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    AI-powered risk assessment for 25 common health conditions
                  </p>
                  <span className="text-sm text-medical-primary group-hover:underline flex items-center gap-1">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              <Link href="/body-systems" className="group">
                <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-medical-primary/30">
                  <div className="p-3 rounded-xl bg-medical-primary/10 w-fit mb-4">
                    <Heart className="h-6 w-6 text-medical-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Body Systems</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Systematic health guidance for all major body systems
                  </p>
                  <span className="text-sm text-medical-primary group-hover:underline flex items-center gap-1">
                    Explore systems <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              <Link href="/find-doctors" className="group">
                <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-medical-primary/30">
                  <div className="p-3 rounded-xl bg-medical-primary/10 w-fit mb-4">
                    <Stethoscope className="h-6 w-6 text-medical-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Find Doctors</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Connect with qualified physicians near your location
                  </p>
                  <span className="text-sm text-medical-primary group-hover:underline flex items-center gap-1">
                    Find nearby <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>

              <Link href="/journals" className="group">
                <div className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-all hover:border-medical-primary/30">
                  <div className="p-3 rounded-xl bg-medical-primary/10 w-fit mb-4">
                    <Brain className="h-6 w-6 text-medical-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Health Journals</h3>
                  <p className="text-sm text-muted-foreground mb-4">Evidence-based articles and wellness insights</p>
                  <span className="text-sm text-medical-primary group-hover:underline flex items-center gap-1">
                    Read articles <ChevronRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Problem-Solution Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Problem Side */}
              <div>
                <Badge variant="secondary" className="mb-4 text-red-600 border-red-200">
                  The Challenge
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                  Healthcare is Complex & Overwhelming
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-red-100">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Delayed Diagnosis</h3>
                      <p className="text-sm text-muted-foreground">
                        Many health conditions go undetected until they become serious, leading to costly treatments
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-red-100">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Information Overload</h3>
                      <p className="text-sm text-muted-foreground">
                        Conflicting health information online makes it difficult to know what to trust
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-red-100">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Access Barriers</h3>
                      <p className="text-sm text-muted-foreground">
                        Finding the right specialists and scheduling appointments can take weeks or months
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solution Side */}
              <div>
                <Badge variant="secondary" className="mb-4 text-medical-primary border-medical-primary/20">
                  Our Solution
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">AI-Powered Health Intelligence</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-medical-primary/10">
                      <CheckCircle className="h-4 w-4 text-medical-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Early Risk Detection</h3>
                      <p className="text-sm text-muted-foreground">
                        AI-powered assessments help identify potential health risks early for timely intervention
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-medical-primary/10">
                      <CheckCircle className="h-4 w-4 text-medical-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Evidence-Based Insights</h3>
                      <p className="text-sm text-muted-foreground">
                        Curated, medically-reviewed information tailored to your specific health concerns
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded-full bg-medical-primary/10">
                      <CheckCircle className="h-4 w-4 text-medical-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Instant Physician Access</h3>
                      <p className="text-sm text-muted-foreground">
                        Connect with qualified doctors near you based on specialty, ratings, and availability
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Glimpse Section */}
      <ProductGlimpse />

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <Footer />
    </div>
  )
}
