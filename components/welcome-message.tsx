import { Card, CardContent } from "@/components/ui/card"

export function WelcomeMessage() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-slide-in-up">
            <h2 className="font-playfair font-bold text-3xl lg:text-4xl text-foreground mb-4">Welcome Message</h2>
            <p className="text-lg text-muted-foreground">Message from the Department Head</p>
          </div>

          <Card
            className="bg-card border-border hover-lift glass-effect animate-slide-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <CardContent className="p-8 lg:p-12">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="flex-shrink-0 animate-float">
                  <div className="relative w-32 h-32 rounded-full overflow-hidden">
                    <div className="absolute inset-0 gradient-animate rounded-full p-1">
                      <div className="w-full h-full rounded-full overflow-hidden bg-background">
                        <img
                          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/167271.jpg-U0h3UfCJP88YjXVQFRFcLwp3OLHTEs.jpeg"
                          alt="Dr. Rahat Hossain Faisal"
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 text-center lg:text-left">
                  <blockquote
                    className="text-lg text-card-foreground mb-6 leading-relaxed animate-slide-in-up"
                    style={{ animationDelay: "0.4s" }}
                  >
                    "Welcome to the Department of Computer Science and Engineering at the University of Barishal. Our
                    mission is to foster excellence in teaching, research, and innovation. We are committed to preparing
                    our students for successful careers in the ever-evolving field of computing, empowering them to
                    become leaders, innovators, and responsible citizens."
                  </blockquote>
                  <div className="animate-slide-in-up" style={{ animationDelay: "0.6s" }}>
                    <div className="font-playfair font-semibold text-lg text-card-foreground hover:text-primary transition-colors duration-300">
                      Dr. Rahat Hossain Faisal
                    </div>
                    <div className="text-muted-foreground">
                      Chairman, Department of Computer Science and Engineering
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
