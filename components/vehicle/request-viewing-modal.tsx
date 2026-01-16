"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface RequestViewingModalProps {
  isOpen: boolean
  onClose: () => void
  vehicleName: string
  vehicleImage?: string
  vehiclePrice?: string
}

export function RequestViewingModal({
  isOpen,
  onClose,
  vehicleName,
  vehicleImage,
  vehiclePrice,
}: RequestViewingModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolioManager: "",
    requirements: "",
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Viewing request submitted:", formData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-4xl bg-card border border-border rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        {vehicleName && (
          <div className="md:w-1/2 relative bg-primary">
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="text-center space-y-6">
                <span className="font-serif text-2xl text-primary-foreground">EvoPack Mobility</span>
                {vehicleImage && (
                  <img
                    src={vehicleImage || "/placeholder.svg?height=400&width=600"}
                    alt={vehicleName}
                    className="w-full max-w-md mx-auto rounded-sm"
                  />
                )}
                <div className="space-y-2">
                  <div className="inline-block px-4 py-1 bg-jasmine text-primary text-xs font-medium uppercase tracking-wider">
                    Available Now
                  </div>
                  <h3 className="font-serif text-3xl text-primary-foreground">{vehicleName}</h3>
                  {vehiclePrice && <p className="text-2xl font-serif text-jasmine">{vehiclePrice}</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className={`${vehicleName ? "md:w-1/2" : "w-full"} p-8 overflow-y-auto`}>
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-muted rounded-sm transition-colors">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl text-foreground">Request Private Viewing</h2>
              <p className="text-sm text-muted-foreground">
                {vehicleName
                  ? "Complete the form below to inquire about this vehicle."
                  : "Complete the form below to schedule a viewing of our collection."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm text-foreground">
                  Full Name
                </Label>
                <Input
                  id="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="bg-card border-border"
                  required
                />
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm text-foreground">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-card border-border"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm text-foreground">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-card border-border"
                    required
                  />
                </div>
              </div>

              {/* Portfolio Manager */}
              <div className="space-y-2">
                <Label htmlFor="portfolioManager" className="text-sm text-foreground">
                  Select a Portfolio Manager
                </Label>
                <select
                  id="portfolioManager"
                  value={formData.portfolioManager}
                  onChange={(e) => setFormData({ ...formData, portfolioManager: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  required
                >
                  <option value="">Select a Portfolio Manager</option>
                  <option value="james">James Mitchell - Performance Vehicles</option>
                  <option value="sarah">Sarah Chen - Luxury Sedans</option>
                  <option value="david">David Thompson - SUV Specialist</option>
                  <option value="emma">Emma Roberts - Classic & Exotic</option>
                </select>
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <Label htmlFor="requirements" className="text-sm text-foreground">
                  Additional Requirements
                </Label>
                <Textarea
                  id="requirements"
                  placeholder="Any specific requirements or preferred viewing times?"
                  value={formData.requirements}
                  onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                  className="bg-card border-border min-h-[100px] resize-none"
                />
              </div>

              <Button type="submit" className="w-full bg-jasmine text-primary hover:bg-jasmine/90">
                Submit Inquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
