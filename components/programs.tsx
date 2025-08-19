import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, BookOpen, Award, ArrowRight } from "lucide-react"

export function Programs() {
  const programs = [
    {
      icon: BookOpen,
      title: "Undergraduate",
      degree: "B.Sc. in Computer Science & Engineering",
      duration: "4 Years",
      description:
        "Comprehensive undergraduate program covering fundamental and advanced topics in computer science and engineering.",
      features: ["Core CS Subjects", "Programming Languages", "Software Engineering", "Database Systems"],
    },
    {
      icon: GraduationCap,
      title: "Postgraduate",
      degree: "M.Sc. in Computer Science & Engineering",
      duration: "2 Years",
      description:
        "Advanced graduate program focusing on specialized areas of computer science with research opportunities.",
      features: ["Advanced Algorithms", "Machine Learning", "Research Methodology", "Thesis Work"],
    },
    {
      icon: Award,
      title: "PhD",
      degree: "Doctor of Philosophy in CSE",
      duration: "3-5 Years",
      description: "Doctoral program for original research contribution in computer science and engineering fields.",
      features: ["Original Research", "Publication Requirements", "Teaching Experience", "Dissertation Defense"],
    },
  ]

  return (
    <section id="programs" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Programs & Degrees</h2>
          <p className="text-lg text-muted-foreground">Explore our comprehensive academic offerings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-lg flex items-center justify-center">
                  <program.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-playfair text-xl text-card-foreground">{program.title}</CardTitle>
                <div className="text-sm text-muted-foreground">{program.degree}</div>
                <div className="text-sm font-medium text-primary">Duration: {program.duration}</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{program.description}</p>
                <div className="space-y-2">
                  <h4 className="font-semibold text-card-foreground">Key Features:</h4>
                  <ul className="space-y-1">
                    {program.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button variant="outline" className="w-full mt-4 bg-transparent">
                  Learn More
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
