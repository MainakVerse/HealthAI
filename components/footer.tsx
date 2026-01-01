import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-white border-t border-border">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6 text-medical-primary" />
                <span className="font-bold text-xl text-foreground">HealthIQ</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4 text-pretty">
                AI-powered health intelligence platform providing risk assessments, body system insights, and physician
                connections.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="#"
                  className="p-2 rounded-lg bg-neutral-100 hover:bg-medical-primary hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-neutral-100 hover:bg-medical-primary hover:text-white transition-colors"
                  aria-label="Twitter"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-neutral-100 hover:bg-medical-primary hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="p-2 rounded-lg bg-neutral-100 hover:bg-medical-primary hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Platform</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/detection" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Disease Detection
                  </Link>
                </li>
                <li>
                  <Link href="/body-systems" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Body Systems
                  </Link>
                </li>
                <li>
                  <Link href="/find-doctors" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Find Doctors
                  </Link>
                </li>
                <li>
                  <Link href="/journals" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Health Journals
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/privacy" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/hipaa" className="text-sm text-muted-foreground hover:text-medical-primary">
                    HIPAA Compliance
                  </Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="text-sm text-muted-foreground hover:text-medical-primary">
                    Medical Disclaimer
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Contact</h3>
              <ul className="space-y-2.5">
                <li className="flex items-start gap-2">
                  <Mail className="h-4 w-4 text-medical-primary mt-0.5 flex-shrink-0" />
                  <a
                    href="mailto:support@healthiq.com"
                    className="text-sm text-muted-foreground hover:text-medical-primary"
                  >
                    support@healthiq.com
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <Phone className="h-4 w-4 text-medical-primary mt-0.5 flex-shrink-0" />
                  <a href="tel:+1234567890" className="text-sm text-muted-foreground hover:text-medical-primary">
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-medical-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">
                    123 Healthcare Ave
                    <br />
                    San Francisco, CA 94102
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © 2026 HealthIQ. All rights reserved. Not a substitute for professional medical advice.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-medical-primary">
                Accessibility
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-medical-primary">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
