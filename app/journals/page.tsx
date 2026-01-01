import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Header } from "@/components/header"
import { Clock, ChevronRight } from "lucide-react"
import Image from "next/image"

const journals = [
  {
    title: "10 Early Warning Signs of Diabetes",
    category: "Endocrine",
    readTime: "5 min",
    image: "/diabetes-awareness.jpg",
    excerpt: "Understanding the early indicators of diabetes can help with timely intervention and management.",
  },
  {
    title: "Heart Health: Prevention Strategies",
    category: "Cardiovascular",
    readTime: "7 min",
    image: "/heart-health.png",
    excerpt: "Evidence-based approaches to maintaining cardiovascular health and preventing heart disease.",
  },
  {
    title: "Understanding Mental Wellness",
    category: "Mental Health",
    readTime: "6 min",
    image: "/mental-wellness.jpg",
    excerpt: "Comprehensive guide to mental health awareness, stress management, and emotional well-being.",
  },
  {
    title: "Respiratory Care in Modern Times",
    category: "Respiratory",
    readTime: "4 min",
    image: "/respiratory-care.jpg",
    excerpt: "Best practices for maintaining lung health and preventing respiratory conditions.",
  },
  {
    title: "Nutrition and Digestive Health",
    category: "Digestive",
    readTime: "6 min",
    image: "/healthy-nutrition-digestive-system.jpg",
    excerpt: "How proper nutrition supports digestive system health and overall wellness.",
  },
  {
    title: "Sleep Quality and Health Outcomes",
    category: "Wellness",
    readTime: "5 min",
    image: "/peaceful-sleep-bedroom.png",
    excerpt: "The critical role of quality sleep in maintaining physical and mental health.",
  },
  {
    title: "Exercise and Musculoskeletal Health",
    category: "Musculoskeletal",
    readTime: "8 min",
    image: "/exercise-fitness-strength-training.jpg",
    excerpt: "Evidence-based exercise strategies for bone and muscle health at every age.",
  },
  {
    title: "Immune System Support",
    category: "Immune",
    readTime: "5 min",
    image: "/immune-system-health-wellness.jpg",
    excerpt: "Natural ways to support and strengthen your immune system function.",
  },
]

export default function JournalsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">Health Journals & Research</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Evidence-based articles, wellness insights, and medical research to help you make informed health
                decisions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {journals.map((journal) => (
                <Card
                  key={journal.title}
                  className="group hover:shadow-lg transition-all cursor-pointer overflow-hidden"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={journal.image || "/placeholder.svg"}
                      alt={journal.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge variant="secondary" className="text-medical-primary border-medical-primary/20">
                        {journal.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{journal.readTime}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-medical-primary transition-colors">
                      {journal.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{journal.excerpt}</p>
                    <span className="text-sm text-medical-primary group-hover:underline flex items-center gap-1">
                      Read article <ChevronRight className="h-4 w-4" />
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
