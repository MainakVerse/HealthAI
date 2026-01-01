"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLoading } from "./loading-context"

export function Header() {
  const pathname = usePathname()
  const { isLoading } = useLoading()

  if (isLoading) return null

  return (
    <header className="border-b border-border bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Heart className="h-6 w-6 text-medical-primary" />
            <span className="text-xl font-semibold text-foreground">HealthIQ</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <Link
              href="/detection"
              className={`transition-colors ${pathname === "/detection" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
            >
              Detection
            </Link>
            <Link
              href="/body-systems"
              className={`transition-colors ${pathname === "/body-systems" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
            >
              Body Systems
            </Link>
            <Link
              href="/find-doctors"
              className={`transition-colors ${pathname === "/find-doctors" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
            >
              Find Doctors
            </Link>
            <Link
              href="/journals"
              className={`transition-colors ${pathname === "/journals" ? "text-medical-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
            >
              Journals
            </Link>
          </nav>
          <Button variant="outline" size="sm">
            Sign In
          </Button>
        </div>
      </div>
    </header>
  )
}
