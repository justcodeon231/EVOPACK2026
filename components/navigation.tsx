"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isMobileMenuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <Link href="/" className="group" onClick={() => setIsMobileMenuOpen(false)}>
            <span
              className={`font-serif text-lg md:text-xl tracking-tight transition-colors ${
                isScrolled ? "text-foreground" : "text-foreground"
              } group-hover:text-accent`}
            >
              EvoPack
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                isScrolled ? "text-foreground hover:text-accent" : "text-foreground hover:text-accent"
              }`}
            >
              Home
            </Link>
            <Link
              href="/showroom"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Showroom
            </Link>
            <Link
              href="/about"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              About
            </Link>
            <Link
              href="/financing"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Financing
            </Link>
            <Link
              href="/lifestyle"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Lifestyle
            </Link>
            <Link
              href="/private-access"
              className={`text-sm font-medium transition-colors ${
                isScrolled
                  ? "text-muted-foreground hover:text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Private Access
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button size="sm" asChild className="bg-jasmine text-primary hover:bg-jasmine/90 transition-all">
              <Link href="/showroom">Request Viewing</Link>
            </Button>
          </div>

          <button
            className="md:hidden p-3 -mr-3"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <>
          {/* Background overlay */}
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Slide-over panel */}
          <div className="fixed top-16 right-0 bottom-0 w-full max-w-sm bg-background border-l border-border z-50 md:hidden overflow-y-auto">
            <div className="flex flex-col h-full p-6">
              {/* Navigation items - vertically stacked */}
              <nav className="flex flex-col gap-6 flex-1">
                <Link
                  href="/"
                  className="text-base font-medium text-foreground hover:text-accent transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/showroom"
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Showroom
                </Link>
                <Link
                  href="/about"
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="/financing"
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Financing
                </Link>
                <Link
                  href="/lifestyle"
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Lifestyle
                </Link>
                <Link
                  href="/private-access"
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Private Access
                </Link>
              </nav>

              {/* Bottom section */}
              <div className="space-y-6 pt-6 border-t border-border">
                <Button
                  size="lg"
                  asChild
                  className="w-full bg-jasmine text-primary hover:bg-jasmine/90"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Link href="/showroom">Request Viewing</Link>
                </Button>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">Theme</span>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  )
}
