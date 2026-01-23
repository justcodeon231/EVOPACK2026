"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ConsultationModal } from "@/components/consultation-modal"
import { StickyCTABar } from "@/components/sticky-cta-bar"
import { useTheme } from "@/lib/theme-provider"

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { theme } = useTheme()

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
        <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none">
          <img
            src="/assets/home/hero/logo-watermark-light.png"
            alt=""
            className={`w-[500px] md:w-[800px] h-auto object-contain mix-blend-multiply transition-opacity duration-700 ease-in-out ${
              theme === "light" ? "opacity-[0.08]" : "opacity-0"
            }`}
            aria-hidden="true"
          />
        </div>

        <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none">
          <img
            src="/assets/home/hero/logo-watermark.png"
            alt=""
            className={`w-[500px] md:w-[800px] h-auto object-contain mix-blend-lighten transition-opacity duration-700 ease-in-out ${
              theme === "dark" ? "opacity-[0.12]" : "opacity-0"
            }`}
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 container mx-auto px-4 md:px-6 lg:px-12 pt-15 md:pt-32 pb-16 md:pb-15">
          <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
            {/* Eyebrow */}
            <div className="inline-block">
              <span className="text-xs uppercase tracking-widest text-accent font-medium">
                Curated Automotive Excellence
              </span>
            </div>

            <h1 className="font-serif text-6xl md:text-6xl lg:text-8xl text-balance leading-[1.1] md:leading-[1.05] text-foreground px-4">
              Where distinction
              <br />
              <span className="text-accent">meets precision</span>
            </h1>

            <p className="text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-4">
              An exclusive portfolio of meticulously selected vehicles, each representing the pinnacle of automotive
              artistry and engineering excellence.
            </p>

            <div className="hidden md:flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
                <Link href="/showroom">Explore Collection</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted px-8 bg-transparent"
                onClick={() => setIsModalOpen(true)}
              >
                Speak to the Founder
              </Button>
            </div>

            <div className="grid grid-cols-3 pb-5 gap-4 md:gap-8 pt-12 md:pt-16 max-w-2xl mx-auto px-4">
              <div className="space-y-1 md:space-y-2">
                <div className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground">250+</div>
                <div className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground">
                  Vehicles Curated
                </div>
              </div>
              <div className="space-y-1 md:space-y-2 border-x border-border">
                <div className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground">R2.5B+</div>
                <div className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground">
                  Portfolio Value
                </div>
              </div>
              <div className="space-y-1 md:space-y-2">
                <div className="text-2xl md:text-3xl lg:text-4xl font-serif text-foreground">98%</div>
                <div className="text-[10px] md:text-xs uppercase tracking-wider text-muted-foreground">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute md:block absolute bottom-12 left-1/2 -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-muted-foreground"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </section>

      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <StickyCTABar onConsultationClick={() => setIsModalOpen(true)} />
    </>
  )
}
