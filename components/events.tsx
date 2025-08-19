import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"

export function Events() {
  const events = [
    {
      type: "Workshop",
      title: "AI & Machine Learning Workshop",
      description: "Learn the fundamentals of AI and ML with hands-on projects and industry experts.",
      date: "2025-08-25",
      time: "10:00 AM - 4:00 PM",
      location: "CSE Lab 1",
      status: "upcoming",
    },
    {
      type: "Seminar",
      title: "Student Project Showcase",
      description: "Final year students present their innovative projects and research work.",
      date: "2025-09-01",
      time: "2:00 PM - 6:00 PM",
      location: "Main Auditorium",
      status: "upcoming",
    },
    {
      type: "Career",
      title: "Industry Connect Session",
      description: "Meet with industry professionals and explore career opportunities.",
      date: "2025-09-15",
      time: "11:00 AM - 3:00 PM",
      location: "Conference Hall",
      status: "upcoming",
    },
  ]

  return (
    <section id="events" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Upcoming Events</h2>
          <p className="text-lg text-muted-foreground">Join us for these exciting upcoming events and workshops</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {events.map((event, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{event.type}</Badge>
                  <Badge variant="outline" className="text-xs">
                    {event.status}
                  </Badge>
                </div>
                <CardTitle className="font-playfair text-xl text-card-foreground">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{event.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-2 text-primary" />
                    {new Date(event.date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2 text-primary" />
                    {event.time}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2 text-primary" />
                    {event.location}
                  </div>
                </div>

                <Button className="w-full mt-4">
                  Register Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
