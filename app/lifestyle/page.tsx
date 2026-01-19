"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function LifestylePage() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  const lifestyleItems = [
    {
      id: 1,
      title: "Heritage Timepieces",
      description: "Curated selection of pre-owned luxury watches from established Swiss manufactures",
      image: "/placeholder.svg?height=800&width=600",
    },
    {
      id: 2,
      title: "Private Aviation Access",
      description: "Fractional ownership and charter partnerships with leading South African operators",
      image: "/placeholder.svg?height=800&width=600",
    },
    {
      id: 3,
      title: "Bespoke Luggage",
      description: "Custom leather goods and travel accessories commissioned through our artisan network",
      image: "/placeholder.svg?height=800&width=600",
    },
    {
      id: 4,
      title: "Fine Art Acquisition",
      description: "Discreet sourcing of contemporary and classic works through our gallery partnerships",
      image: "/placeholder.svg?height=800&width=600",
    },
    {
      id: 5,
      title: "Experiential Access",
      description: "Exclusive invitations to private viewings, launches, and collector events",
      image: "/placeholder.svg?height=800&width=600",
    },
    {
      id: 6,
      title: "Rare Spirits Collection",
      description: "Investment-grade whisky, cognac, and wine sourced from private cellars",
      image: "/placeholder.svg?height=800&width=600",
    },
  ]

  const handleSignalInterest = async () => {
    setIsSubmitting(true)
    setSubmitStatus(null)

    console.log("[v0] Submitting lifestyle interest:", { ...formData, itemId: selectedItem })

    const { createLead } = await import('@/app/actions/leads')

    const selectedItemName = lifestyleItems.find(item => item.id === selectedItem)?.title || 'Lifestyle Item'

    const result = await createLead({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: `Interest in: ${selectedItemName}\n\n${formData.message}`,
      source: 'lifestyle_page',
      lead_type: 'lifestyle_interest',
    })

    console.log("[v0] Lifestyle interest result:", result)

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Thank you! We will contact you soon to discuss this opportunity.' })
      setTimeout(() => {
        setSelectedItem(null)
        setFormData({ name: "", email: "", phone: "", message: "" })
        setSubmitStatus(null)
      }, 2000)
    } else {
      setSubmitStatus({ type: 'error', message: result.error || 'Failed to submit. Please try again.' })
    }

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="text-xs uppercase tracking-widest text-accent font-medium">Beyond Automotive</span>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">Lifestyle Curation</h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              Access to exceptional objects and experiences beyond our automotive collection
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {lifestyleItems.map((item, index) => (
              <div
                key={item.id}
                className="group cursor-pointer opacity-0 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
                onClick={() => setSelectedItem(item.id)}
              >
                <div className="space-y-4">
                  <div className="aspect-[3/4] overflow-hidden bg-muted">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl text-foreground group-hover:text-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    <Button variant="ghost" className="text-accent hover:text-accent/80 p-0 h-auto font-normal text-sm">
                      Signal Interest →
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interest Modal */}
      <Dialog open={selectedItem !== null} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Signal Interest</DialogTitle>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            <p className="text-sm text-muted-foreground">
              Complete this form and a member of our team will contact you to discuss availability and arrange a private
              viewing.
            </p>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="interest-name">Name</Label>
                <Input
                  id="interest-name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interest-email">Email</Label>
                <Input
                  id="interest-email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interest-phone">Phone</Label>
                <Input
                  id="interest-phone"
                  type="tel"
                  placeholder="+27 XX XXX XXXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interest-message">Message (Optional)</Label>
                <Textarea
                  id="interest-message"
                  placeholder="Any specific requirements or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                />
              </div>
              {submitStatus && (
                <div className={`p-3 rounded-sm text-sm ${
                  submitStatus.type === 'success' 
                    ? 'bg-green-500/10 text-green-600 border border-green-500/20' 
                    : 'bg-red-500/10 text-red-600 border border-red-500/20'
                }`}>
                  {submitStatus.message}
                </div>
              )}

              <Button
                onClick={handleSignalInterest}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!formData.name || !formData.email || !formData.phone || isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Interest'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  )
}
