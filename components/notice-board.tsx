import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, Calendar, FileText, Award, Clock } from "lucide-react"

export function NoticeBoard() {
  const notices = [
    {
      icon: FileText,
      title: "Class Test for CSE-2101",
      description: "Class Test for CSE-2101 will be held on 20 August, 2025 at 10:00 AM in Classroom 1.",
      date: "2025-08-15",
      type: "Academic",
      urgent: false,
    },
    {
      icon: Calendar,
      title: "Android App Development Workshop",
      description: "Registration for the Android App Development Workshop is open now! Limited seats available.",
      date: "2025-08-18",
      type: "Workshop",
      urgent: true,
    },
    {
      icon: Award,
      title: "National ICT Award 2025",
      description: "Congratulations! Our department has won the National ICT Award 2025.",
      date: "2025-08-10",
      type: "Achievement",
      urgent: false,
    },
    {
      icon: Clock,
      title: "Staff Meeting",
      description: "নোটিশ: স্টাফ রুমে আগামীকাল সকাল ৯টায় জরুরি মিটিং অনুষ্ঠিত হবে।",
      date: "2025-08-19",
      type: "Administrative",
      urgent: true,
    },
  ]

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Notice Board</h2>
          <p className="text-lg text-muted-foreground">Latest announcements and updates from the department</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6">
            {notices.map((notice, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <notice.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold text-card-foreground">{notice.title}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={notice.urgent ? "destructive" : "secondary"} className="text-xs">
                            {notice.type}
                          </Badge>
                          {notice.urgent && (
                            <Badge variant="outline" className="text-xs">
                              <Bell className="h-3 w-3 mr-1" />
                              Urgent
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">{new Date(notice.date).toLocaleDateString()}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{notice.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
