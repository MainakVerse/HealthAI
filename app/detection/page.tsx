import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import {
  Activity,
  Heart,
  Droplet,
  Brain,
  Eye,
  Bone,
  Wind,
  Leaf,
  Zap,
  Pill,
  Users,
  Shield,
  AlertCircle,
} from "lucide-react"

const diseases = [
  { name: "Diabetes", icon: Droplet, description: "Blood sugar regulation disorder", risk: "Medium" },
  { name: "Hypertension", icon: Activity, description: "High blood pressure condition", risk: "Low" },
  { name: "Asthma", icon: Wind, description: "Respiratory airway disorder", risk: "Low" },
  { name: "Arthritis", icon: Bone, description: "Joint inflammation condition", risk: "Medium" },
  { name: "Depression", icon: Brain, description: "Mental health disorder", risk: "Medium" },
  { name: "Migraine", icon: Brain, description: "Severe headache disorder", risk: "Low" },
  { name: "Obesity", icon: Users, description: "Excess body fat condition", risk: "High" },
  { name: "Heart Disease", icon: Heart, description: "Cardiovascular conditions", risk: "Medium" },
  { name: "COPD", icon: Wind, description: "Chronic lung disease", risk: "Low" },
  { name: "Kidney Disease", icon: Droplet, description: "Renal function disorder", risk: "Low" },
  { name: "Liver Disease", icon: Leaf, description: "Hepatic dysfunction", risk: "Low" },
  { name: "Thyroid Disorder", icon: Zap, description: "Endocrine gland condition", risk: "Medium" },
  { name: "Anemia", icon: Droplet, description: "Low red blood cell count", risk: "Medium" },
  { name: "Osteoporosis", icon: Bone, description: "Bone density loss", risk: "Low" },
  { name: "Glaucoma", icon: Eye, description: "Optic nerve damage", risk: "Low" },
  { name: "Sleep Apnea", icon: Wind, description: "Breathing interruption disorder", risk: "Medium" },
  { name: "Cholesterol", icon: Activity, description: "High lipid levels", risk: "High" },
  { name: "Stroke Risk", icon: Brain, description: "Cerebrovascular event risk", risk: "Medium" },
  { name: "Cancer Risk", icon: AlertCircle, description: "Cellular abnormality risk", risk: "Low" },
  { name: "Alzheimer's", icon: Brain, description: "Progressive memory loss", risk: "Low" },
  { name: "Parkinson's", icon: Brain, description: "Movement disorder", risk: "Low" },
  { name: "Pneumonia", icon: Wind, description: "Lung infection risk", risk: "Low" },
  { name: "UTI Risk", icon: Droplet, description: "Urinary tract infection", risk: "Medium" },
  { name: "Gastritis", icon: Pill, description: "Stomach inflammation", risk: "Medium" },
  { name: "Eczema", icon: Leaf, description: "Skin inflammation condition", risk: "Low" },
]

export default function DetectionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4 text-medical-primary border-medical-primary/20">
                <Shield className="h-3 w-3 mr-1" />
                Evidence-Based Risk Assessment
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Disease Detection & Risk Guidance</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                AI-powered risk assessment for 25 common health conditions. Understand your risk profile with confidence
                indicators and preventive guidance.
              </p>
              <p className="text-xs text-muted-foreground mt-4 flex items-center justify-center gap-1">
                <AlertCircle className="h-3 w-3" />
                Not a diagnostic tool. Always consult qualified medical professionals for health concerns.
              </p>
            </div>

            <div className="mb-8 flex justify-center">
              <Button size="lg" className="bg-medical-primary hover:bg-medical-primary-dark text-white">
                Start Risk Assessment
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {diseases.map((disease) => {
                const Icon = disease.icon
                return (
                  <Card
                    key={disease.name}
                    className="group hover:shadow-md transition-all cursor-pointer border-border hover:border-medical-primary/30"
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center gap-3">
                        <div
                          className={`p-3 rounded-xl ${
                            disease.risk === "High"
                              ? "bg-risk-high/10"
                              : disease.risk === "Medium"
                                ? "bg-risk-medium/10"
                                : "bg-risk-low/10"
                          }`}
                        >
                          <Icon
                            className={`h-6 w-6 ${
                              disease.risk === "High"
                                ? "text-risk-high"
                                : disease.risk === "Medium"
                                  ? "text-risk-medium"
                                  : "text-risk-low"
                            }`}
                          />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm text-foreground mb-1">{disease.name}</h3>
                          <p className="text-xs text-muted-foreground mb-2">{disease.description}</p>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              disease.risk === "High"
                                ? "border-risk-high text-risk-high"
                                : disease.risk === "Medium"
                                  ? "border-risk-medium text-risk-medium"
                                  : "border-risk-low text-risk-low"
                            }`}
                          >
                            {disease.risk} Risk
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
