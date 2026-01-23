"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface StickyCTABarProps {
  onConsultationClick: () => void
}

export function StickyCTABar({ onConsultationClick }: StickyCTABarProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercentage = (scrollPosition / pageHeight) * 100

      // Show when scrolled past 25% of page height
      setIsVisible(scrollPercentage > 25)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleWhatsAppClick = () => {
    const phoneNumber = "27652288169" // Format: country code + number without +
    const message = encodeURIComponent("Good day, I am interested in discussing vehicle acquisition with EvoPack Mobility Group.")
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank")
  }

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-background/95 backdrop-blur-md border-t border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <Button
            onClick={onConsultationClick}
            size="lg"
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
          >
            Speak to an Advisor
          </Button>
          <Button
            onClick={handleWhatsAppClick}
            size="lg"
            variant="outline"
            className="flex-1 border-border hover:bg-muted bg-transparent font-medium"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </div>
  )
}
