import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin } from "lucide-react"

export function AlumniStories() {
  const alumni = [
    {
      name: "Md. Karim Rahman",
      position: "Software Engineer at Google",
      batch: "Batch 2020",
      location: "Mountain View, CA",
      testimonial:
        "CSE-BU provided me with a strong foundation in computer science. The practical projects and research experience helped me secure my dream job at Google.",
      rating: 5,
    },
    {
      name: "Fatima Akter",
      position: "AI Research Scientist",
      batch: "Batch 2019",
      location: "MIT, Boston",
      testimonial:
        "The research opportunities at CSE-BU shaped my career in AI. I'm now leading cutting-edge research in machine learning at a top AI lab.",
      rating: 5,
    },
    {
      name: "Ahmed Hassan",
      position: "Tech Entrepreneur",
      batch: "Batch 2018",
      location: "Dhaka, Bangladesh",
      testimonial:
        "CSE-BU taught me to think innovatively. I founded my own tech startup that now serves thousands of customers across Bangladesh.",
      rating: 5,
    },
  ]

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Alumni Success Stories</h2>
          <p className="text-lg text-muted-foreground">
            Our graduates are making their mark in the tech industry worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {alumni.map((alumnus, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                    <img
                      src={`/smiling-woman-curly-brown-hair-headshot.png?height=64&width=64&query=professional headshot of ${alumnus.name}`}
                      alt={alumnus.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <h3 className="font-playfair font-semibold text-lg text-card-foreground">{alumnus.name}</h3>
                  <p className="text-sm font-medium text-primary">{alumnus.position}</p>
                  <Badge variant="outline" className="mt-1">
                    {alumnus.batch}
                  </Badge>
                </div>

                <blockquote className="text-sm text-muted-foreground leading-relaxed mb-4 italic">
                  "{alumnus.testimonial}"
                </blockquote>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 mr-1" />
                    {alumnus.location}
                  </div>
                  <div className="flex items-center">
                    {[...Array(alumnus.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
