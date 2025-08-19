import { Mail, Phone, MapPin, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer id="contact" className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Department Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">CSE</span>
              </div>
              <div>
                <h3 className="font-playfair font-bold text-lg text-card-foreground">CSE Department</h3>
                <p className="text-xs text-muted-foreground">University of Barishal</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Fostering excellence in teaching, research, and innovation in computer science and engineering.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-card-foreground">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Programs", "Faculty", "Research", "Students", "Events"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-card-foreground">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-2 text-primary" />
                Kornokathi, Barishal-8254, Bangladesh
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mr-2 text-primary" />
                0431-2177771-77
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mr-2 text-primary" />
                registrar@bu.ac.bd
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-card-foreground">Follow Us</h4>
            <div className="space-y-3">
              <div className="space-y-2">
                <a
                  href="https://www.facebook.com/groups/programmingclub.csebu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Facebook className="h-4 w-4 mr-2 text-primary" />
                  Programming Club
                </a>
                <a
                  href="https://www.facebook.com/groups/1563416103893522"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Facebook className="h-4 w-4 mr-2 text-primary" />
                  CSE Students' Welfare Association
                </a>
                <a
                  href="https://www.facebook.com/groups/464917290605590"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Facebook className="h-4 w-4 mr-2 text-primary" />
                  CSE Family
                </a>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Connect with our student communities and programming club.</p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Department of Computer Science & Engineering, University of Barishal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
