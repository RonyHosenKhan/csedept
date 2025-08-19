import { Card, CardContent } from "@/components/ui/card"
import { Users, GraduationCap, FileText, Building } from "lucide-react"

export function DepartmentHighlights() {
  const highlights = [
    {
      icon: Users,
      number: "500+",
      label: "Students",
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: GraduationCap,
      number: "15+",
      label: "Faculty",
      color: "text-green-600 dark:text-green-400",
    },
    {
      icon: FileText,
      number: "50+",
      label: "Research Publications",
      color: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: Building,
      number: "8+",
      label: "Labs & Facilities",
      color: "text-orange-600 dark:text-orange-400",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Department Highlights</h2>
          <p className="text-lg text-muted-foreground">Key statistics that showcase our academic excellence</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-lg bg-background flex items-center justify-center ${item.color}`}
                >
                  <item.icon className="h-8 w-8" />
                </div>
                <div className="text-3xl font-bold text-card-foreground mb-2">{item.number}</div>
                <div className="text-muted-foreground font-medium">{item.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
