import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Preloader } from "@/components/preloader"
import { LoadingProvider } from "@/components/loading-context"
import LayoutWrapper from "@/components/layout-wrapper" 
import { Providers } from "@/components/providers" // <--- Import this
import "./globals.css"

const _geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const _geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "HealthIQ - AI-Powered Health Risk Detection & Guidance",
  description:
    "Non-diagnostic risk assessment and preventive care guidance. Understand your health risks across 25 conditions with complete privacy protection.",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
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
        {/* Wrap everything in Providers for Auth Session access */}
        <Providers>
          <LoadingProvider>
            <Preloader />
            <LayoutWrapper>
              {children}
            </LayoutWrapper>
          </LoadingProvider>
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}