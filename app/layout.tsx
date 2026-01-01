import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Preloader } from "@/components/preloader"
import { LoadingProvider } from "@/components/loading-context"
import LayoutWrapper from "@/components/layout-wrapper" // Import the persistent shell
import "./globals.css"

const _geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans", // Define variable for Tailwind
})

const _geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono", // Define variable for Tailwind
})

export const metadata: Metadata = {
  title: "HealthIQ - AI-Powered Health Risk Detection & Guidance",
  description:
    "Non-diagnostic risk assessment and preventive care guidance. Understand your health risks across 25 conditions with complete privacy protection.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${_geist.variable} ${_geistMono.variable}`}>
        <LoadingProvider>
          <Preloader />
          {/* We wrap the children in the LayoutWrapper here. 
            This ensures the SideNav persists while the internal {children} 
            (your specific pages) update on navigation.
          */}
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </LoadingProvider>
        <Analytics />
      </body>
    </html>
  )
}