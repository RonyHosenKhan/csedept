import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone } from "lucide-react"

export function Faculty() {
  const facultyMembers = [
    {
      name: "Md. Erfan",
      position: "Assistant Professor & Chairman",
      email: "irfan.bucse@gmail.com",
      phone: "01799598455",
      specialization: "Software Engineering, Database Systems",
    },
    {
      name: "Dr. Rahat Hossain Faisal",
      position: "Associate Professor",
      email: "rhfaisal@bu.ac.bd",
      phone: "+8801733977761",
      specialization: "Machine Learning, Data Mining",
    },
    {
      name: "Dr. Md Manjur Ahmed",
      position: "Associate Professor",
      email: "mmahmed@bu.ac.bd",
      phone: "01851924944",
      specialization: "Computer Networks, Cybersecurity",
    },
    {
      name: "Md Mostafijur Rahman",
      position: "Assistant Professor",
      email: "mostafij.csebu@gmail.com",
      phone: "+8801739097182",
      specialization: "Algorithms, Computational Theory",
    },
    {
      name: "Dr. Tania Islam",
      position: "Assistant Professor",
      email: "tania.bd.09@gmail.com",
      phone: "01059505136",
      specialization: "Artificial Intelligence, NLP",
    },
    {
      name: "Sohely Jahan",
      position: "Assistant Professor",
      email: "sohely.cse@gmail.com",
      phone: "01317419066",
      specialization: "Human-Computer Interaction, UI/UX",
    },
    {
      name: "Md Samsuddoha",
      position: "Assistant Professor",
      email: "sams.csebu@gmail.com",
      phone: "+8801737-349075",
      specialization: "Web Development, Frontend Technologies",
    },
  ]

  return (
    <section id="faculty" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Our Faculty</h2>
          <p className="text-lg text-muted-foreground">Meet our distinguished faculty members</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facultyMembers.map((faculty, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="w-20 h-20 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                    <img
                      src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6606-male-user-d4vdD83qmmaPTucJOnA0tT5ih5A0nR.png"
                      alt={faculty.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <h3 className="font-playfair font-semibold text-lg text-card-foreground">{faculty.name}</h3>
                  <Badge variant="secondary" className="mt-1">
                    {faculty.position}
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="text-sm text-muted-foreground">
                    <strong>Specialization:</strong> {faculty.specialization}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Mail className="h-4 w-4 mr-2 text-primary" />
                      <a href={`mailto:${faculty.email}`} className="hover:text-primary transition-colors">
                        {faculty.email}
                      </a>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Phone className="h-4 w-4 mr-2 text-primary" />
                      <span>{faculty.phone}</span>
                    </div>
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
