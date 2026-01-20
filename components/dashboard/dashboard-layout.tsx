"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LayoutDashboard, Users, Car, Menu, X, UserCircle, LogOut } from "lucide-react"
import { useState } from "react"
import type { User as UserType } from "@/lib/types"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"

interface DashboardLayoutProps {
  children: ReactNode
  currentUser: UserType
  pageTitle?: string
  pageSubtext?: string
}

export function DashboardLayout({ children, currentUser, pageTitle, pageSubtext }: DashboardLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const isAdmin = currentUser.role === "admin"

  const handleLogout = async () => {
    setIsLoggingOut(true)
    const supabase = getSupabaseBrowserClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const adminNavItems = [
    { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/leads", label: "Leads", icon: Users },
    { href: "/admin/vehicles", label: "Vehicles", icon: Car },
    { href: "/admin/users", label: "Team Management", icon: UserCircle },
  ]

  const signOutNavItem = {
  label: "Sign Out",
  icon: LogOut,
  action: handleLogout,
  }


  const salesNavItems = [
    { href: "/sales", label: "Dashboard", icon: LayoutDashboard },
    { href: "/sales/leads", label: "Assigned Leads", icon: Users },
  ]

  const navItems = isAdmin ? adminNavItems : salesNavItems

  // Default page info if not provided
  const displayTitle = pageTitle || "Dashboard"
  const displaySubtext = pageSubtext || `Welcome back, ${isAdmin ? "Admin" : "Sales"}`

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border/50">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:pl-72 lg:pr-8">
          <div>
            <h1 className="text-lg sm:text-xl font-semibold text-foreground">{displayTitle}</h1>
            <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">{displaySubtext}</p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-card border-r border-border/50 transition-transform ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-border/50">
            <Link href="/" className="block">
              <h1 className="text-xl font-serif tracking-wide">EvoPack</h1>
              <p className="text-xs text-muted-foreground mt-1">Mobility Group</p>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? "bg-jasmine/10 text-foreground font-medium border-l-2 border-jasmine"
                    : "text-muted-foreground hover:bg-accent/10 hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })
          }

          {/* Sign Out – last nav item */}
          <button
            onClick={() => {
              setMobileMenuOpen(false)
              handleLogout()
            }}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent/10 hover:text-foreground transition-colors"
          >
            <LogOut className="h-4 w-4" />
            {isLoggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </nav>


          {/* User info */}
          <div className="p-4 border-t border-border/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{currentUser.full_name}</p>
                <p className="text-xs text-muted-foreground truncate">{currentUser.email}</p>
              </div>
              <Badge variant="outline" className="ml-2 text-xs capitalize">
                {currentUser.role}
              </Badge>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64 pt-16">
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      {/* Mobile menu overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden top-16"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  )
}
