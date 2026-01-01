import { Star, Quote } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Healthcare Professional",
    avatar: "/avatar-sarah.jpg",
    rating: 5,
    text: "This platform has revolutionized how I guide my patients towards preventive care. The risk assessments are incredibly detailed and help facilitate meaningful conversations about health.",
  },
  {
    id: 2,
    name: "James Chen",
    role: "Patient Advocate",
    avatar: "/avatar-james.jpg",
    rating: 5,
    text: "Finally, a platform that respects privacy while providing actionable health insights. The doctor finder feature saved me weeks of research when I needed a specialist.",
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    role: "Primary Care Physician",
    avatar: "/avatar-emily.jpg",
    rating: 5,
    text: "The evidence-based approach and clear disclaimers make this a trustworthy resource. I often recommend it to patients who want to learn more about their health conditions.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Trusted by Healthcare Community</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See what healthcare professionals and patients are saying about our platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-neutral-50 rounded-xl p-6 relative">
                <Quote className="h-8 w-8 text-medical-primary/20 absolute top-4 right-4" />
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 text-pretty">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                    <AvatarFallback className="bg-medical-primary text-white">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
