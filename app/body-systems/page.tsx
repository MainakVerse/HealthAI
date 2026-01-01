import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Header } from "@/components/header"
import { Heart, Wind, Pill, Brain, Zap, Bone, Shield, Droplet, Users, AlertCircle } from "lucide-react"

const bodySystems = [
  {
    name: "Cardiovascular",
    icon: Heart,
    description: "Heart and blood vessels",
    conditions: ["Hypertension", "Coronary artery disease", "Heart failure"],
    prevention: "Regular exercise, healthy diet, stress management",
  },
  {
    name: "Respiratory",
    icon: Wind,
    description: "Lungs and airways",
    conditions: ["Asthma", "COPD", "Pneumonia"],
    prevention: "Avoid smoking, air quality awareness, breathing exercises",
  },
  {
    name: "Digestive",
    icon: Pill,
    description: "Stomach and intestines",
    conditions: ["Gastritis", "IBS", "Liver disease"],
    prevention: "Balanced diet, hydration, probiotics",
  },
  {
    name: "Nervous",
    icon: Brain,
    description: "Brain and nerves",
    conditions: ["Stroke", "Neuropathy", "Seizures"],
    prevention: "Mental exercises, adequate sleep, stress reduction",
  },
  {
    name: "Endocrine",
    icon: Zap,
    description: "Hormones and glands",
    conditions: ["Diabetes", "Thyroid disorders", "Hormonal imbalance"],
    prevention: "Regular screening, balanced nutrition, exercise",
  },
  {
    name: "Musculoskeletal",
    icon: Bone,
    description: "Bones and muscles",
    conditions: ["Arthritis", "Osteoporosis", "Back pain"],
    prevention: "Weight-bearing exercise, calcium intake, posture",
  },
  {
    name: "Immune",
    icon: Shield,
    description: "Defense system",
    conditions: ["Autoimmune disorders", "Allergies", "Infections"],
    prevention: "Vaccination, hygiene, balanced diet",
  },
  {
    name: "Urinary",
    icon: Droplet,
    description: "Kidneys and bladder",
    conditions: ["UTI", "Kidney stones", "Renal disease"],
    prevention: "Hydration, hygiene, regular check-ups",
  },
  {
    name: "Reproductive",
    icon: Users,
    description: "Reproductive organs",
    conditions: ["PCOS", "Infertility", "Prostate issues"],
    prevention: "Regular screening, safe practices, healthy lifestyle",
  },
]

export default function BodySystemsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Healthcare Guidance by Body System
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Systematic preventive care and early warning signs for all major body systems. Explore conditions,
                prevention strategies, and wellness guidance.
              </p>
            </div>
            <Tabs defaultValue={bodySystems[0].name} className="w-full">
              <TabsList className="grid grid-cols-3 lg:grid-cols-9 w-full mb-8 h-auto">
                {bodySystems.map((system) => {
                  const Icon = system.icon
                  return (
                    <TabsTrigger
                      key={system.name}
                      value={system.name}
                      className="flex flex-col items-center gap-1 py-3 data-[state=active]:bg-medical-primary/10 data-[state=active]:text-medical-primary"
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-xs hidden lg:inline">{system.name}</span>
                    </TabsTrigger>
                  )
                })}
              </TabsList>
              {bodySystems.map((system) => {
                const Icon = system.icon
                return (
                  <TabsContent key={system.name} value={system.name}>
                    <Card className="border-medical-primary/20">
                      <CardContent className="p-8">
                        <div className="flex items-start gap-4 mb-6">
                          <div className="p-4 rounded-xl bg-medical-primary/10">
                            <Icon className="h-8 w-8 text-medical-primary" />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-foreground mb-2">{system.name} System</h3>
                            <p className="text-muted-foreground">{system.description}</p>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                              <AlertCircle className="h-4 w-4 text-medical-primary" />
                              Common Conditions
                            </h4>
                            <ul className="space-y-2">
                              {system.conditions.map((condition) => (
                                <li key={condition} className="text-sm text-muted-foreground flex items-start gap-2">
                                  <span className="text-medical-primary mt-1">•</span>
                                  {condition}
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                              <Shield className="h-4 w-4 text-medical-primary" />
                              Prevention Strategy
                            </h4>
                            <p className="text-sm text-muted-foreground">{system.prevention}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )
              })}
            </Tabs>
          </div>
        </div>
      </section>
    </div>
  )
}
