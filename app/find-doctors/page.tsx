import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Activity, Stethoscope, MapPin, Star, Search } from "lucide-react"
import { Suspense } from "react"

const physicians = [
  {
    name: "Dr. Sarah Chen",
    specialty: "Cardiologist",
    rating: 4.9,
    distance: "0.8 km",
    hospital: "Central Medical Center",
    reviews: 324,
  },
  {
    name: "Dr. Michael Roberts",
    specialty: "General Physician",
    rating: 4.8,
    distance: "1.2 km",
    hospital: "City Health Clinic",
    reviews: 256,
  },
  {
    name: "Dr. Priya Sharma",
    specialty: "Endocrinologist",
    rating: 4.9,
    distance: "1.5 km",
    hospital: "Wellness Hospital",
    reviews: 198,
  },
  {
    name: "Dr. James Wilson",
    specialty: "Pulmonologist",
    rating: 4.7,
    distance: "2.1 km",
    hospital: "Respiratory Care Center",
    reviews: 142,
  },
  {
    name: "Dr. Emily Taylor",
    specialty: "Neurologist",
    rating: 4.8,
    distance: "2.3 km",
    hospital: "Neuro Institute",
    reviews: 287,
  },
  {
    name: "Dr. David Kumar",
    specialty: "Gastroenterologist",
    rating: 4.6,
    distance: "2.8 km",
    hospital: "Digestive Health Center",
    reviews: 164,
  },
]

function SearchSection() {
  return (
    <div className="mb-8 flex flex-col md:flex-row gap-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search by specialty or doctor name..." className="pl-10" />
      </div>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Your location" className="pl-10 md:w-64" />
      </div>
    </div>
  )
}

export default function FindDoctorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Find Qualified Physicians Near You
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Connect with trusted medical professionals in your area. Filter by specialty, ratings, and distance to
                find the right healthcare provider.
              </p>
            </div>
            <Suspense fallback={<div className="mb-8 h-10" />}>
              <SearchSection />
            </Suspense>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {physicians.map((physician) => (
                <Card key={physician.name} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-medical-primary/10 flex items-center justify-center">
                          <Stethoscope className="h-6 w-6 text-medical-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">{physician.name}</h3>
                          <p className="text-sm text-muted-foreground">{physician.specialty}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{physician.distance} away</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Activity className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{physician.hospital}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium text-foreground">{physician.rating}</span>
                        <span className="text-muted-foreground">({physician.reviews} reviews)</span>
                      </div>
                    </div>
                    <Button className="w-full bg-medical-primary hover:bg-medical-primary-dark text-white">
                      Book Appointment
                    </Button>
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
