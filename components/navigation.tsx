"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/showroom", label: "Showroom" },
  { href: "/about", label: "About" },
  { href: "/financing", label: "Financing" },
  /*{ href: "/lifestyle", label: "Lifestyle" },*/
  /*{ href: "/private-access", label: "Private Access" },*/
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  return (
    <>
      {/* Fixed Top Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 bg-background border-b border-border/50 transition-all ${
        isScrolled ? 'shadow-sm' : ''
      }`}>
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="group flex-shrink-0 flex items-center gap-2">
            <div className="relative h-11 w-36 md:h-14 md:w-44">
              <Image 
                src="/assets/home/hero/nav-logo.png" 
                alt="EvoPack Mobility Group Logo" 
                fill
                className="object-contain transition-opacity duration-200 group-hover:opacity-80"
                priority
              />
            </div>
            <span className="font-serif text-xl md:text-2xl tracking-tight text-foreground group-hover:text-accent transition-colors duration-200">
              EvoPack
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-sm ${
                  pathname === link.href
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
            <Button size="sm" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/showroom">Request Viewing</Link>
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-card border-r border-border/50 transition-transform lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    isActive
                      ? "bg-accent/10 text-accent font-medium"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            {/* Bottom Actions */}
            <div className="p-4 border-t border-border/50 space-y-2">
              <Button
                variant="outline"
                size="lg"
                asChild
                className="w-full bg-transparent"
                onClick={() => setMobileMenuOpen(false)}
                >
                <Link href="/auth/login">Sign In</Link>
              </Button>
              <Button
                size="lg"
                asChild
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => setMobileMenuOpen(false)}
                >
                <Link href="/showroom">Request Viewing</Link>
              </Button>
            </div>
          </nav>
        </div>
      </aside>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden top-16"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  )
}
