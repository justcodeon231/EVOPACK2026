import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Private Access | EvoPack",
  description: "Staff and partner access",
}

export default function PrivateAccessPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative pt-32 pb-20 min-h-screen flex items-center justify-center bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground">Private Access</h1>
            <p className="text-lg text-muted-foreground">
              This area is reserved for EvoPack staff and authorized partners.
            </p>
            <div className="pt-8">
              <div className="bg-card border border-border rounded-sm p-8 space-y-6">
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Email address"
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
                  />
                  <button className="w-full px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-sm transition-colors">
                    Sign In
                  </button>
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  For access inquiries, contact your administrator
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
