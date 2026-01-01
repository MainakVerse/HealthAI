"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { useLoading } from "./loading-context"

export function Preloader() {
  const { isLoading, setIsLoading } = useLoading()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 40)

    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => {
      clearTimeout(timer)
      clearInterval(progressInterval)
    }
  }, [setIsLoading])

  if (!isLoading) return null

  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (progress / 100) * circumference

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-white transition-opacity duration-500 ${
        isLoading ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Circular Progress Background */}
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 160 160">
            {/* Background circle */}
            <circle cx="80" cy="80" r={radius} stroke="#E5E7EB" strokeWidth="8" fill="none" />
            {/* Progress circle */}
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="#0066CC"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-200 ease-out"
            />
          </svg>

          {/* Logo with blink animation */}
          <div className="relative w-24 h-24 animate-[blink_1s_ease-in-out_infinite]">
            <Image
              src="/images/image.png"
              alt="Star of Life - Emergency Medical Services Symbol"
              width={96}
              height={96}
              className="w-full h-full object-contain"
              priority
            />
          </div>
        </div>

        {/* Loading text */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-lg font-semibold text-medical-600">Health IQ</p>
          <p className="text-sm text-gray-500">{progress}%</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  )
}
