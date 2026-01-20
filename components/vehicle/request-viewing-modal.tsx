"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createLead } from "@/app/actions/leads"
import { getSalespeople } from "@/app/actions/users"

interface RequestViewingModalProps {
  isOpen: boolean
  onClose: () => void
  vehicleName: string
  vehicleImage?: string
  vehiclePrice?: string
  vehicleId?: string
}

export function RequestViewingModal({
  isOpen,
  onClose,
  vehicleName,
  vehicleImage,
  vehiclePrice,
  vehicleId,
}: RequestViewingModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolioManager: "",
    requirements: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)
  const [salespeople, setSalespeople] = useState<Array<{ id: string; full_name: string; email: string }>>([])

  useEffect(() => {
    const fetchSalespeople = async () => {
      const result = await getSalespeople()
      if (result.success && result.data) {
        setSalespeople(result.data)
      }
    }
    if (isOpen) {
      fetchSalespeople()
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    console.log('[v0] Submitting viewing request:', formData)

    const message = formData.requirements || 'No additional requirements specified'

    // Determine source based on whether we have a vehicle ID
    const source = vehicleId ? 'viewing_request' : 'footer_private_viewing'

    const result = await createLead({
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      message: message,
      source: source,
      vehicle_id: vehicleId,
      portfolio_manager_id: formData.portfolioManager || null,
    })

    console.log('[v0] Viewing request result:', result)

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Thank you! We will contact you soon to arrange your viewing.' })
      setTimeout(() => {
        onClose()
        setFormData({ fullName: '', email: '', phone: '', portfolioManager: '', requirements: '' })
        setSubmitStatus(null)
      }, 2000)
    } else {
      setSubmitStatus({ type: 'error', message: result.error || 'Failed to submit. Please try again.' })
    }

    setIsSubmitting(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-4xl bg-card border border-border rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[95vh] sm:max-h-[90vh]">
        {vehicleName && (
          <div className="md:w-1/2 relative bg-primary hidden md:block">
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

        <div className={`${vehicleName ? "md:w-1/2" : "w-full"} p-4 sm:p-6 md:p-8 overflow-y-auto`}>
          {/* Close Button */}
          <button onClick={onClose} className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 hover:bg-muted rounded-sm transition-colors z-10">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-6 sm:h-6">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div className="space-y-4 sm:space-y-6">
            {vehicleName && (
              <div className="md:hidden text-center pb-4 border-b border-border">
                <h3 className="font-serif text-xl text-foreground">{vehicleName}</h3>
                {vehiclePrice && <p className="text-lg font-serif text-accent mt-1">{vehiclePrice}</p>}
              </div>
            )}

            <div className="space-y-2">
              <h2 className="font-serif text-2xl sm:text-3xl text-foreground">Request Private Viewing</h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {vehicleName
                  ? "Complete the form below to inquire about this vehicle."
                  : "Complete the form below to schedule a viewing of our collection."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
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

              {/* Portfolio Manager - Optional */}
              <div className="space-y-2">
                <Label htmlFor="portfolioManager" className="text-sm text-foreground">
                  Select a Portfolio Manager <span className="text-muted-foreground">(Optional)</span>
                </Label>
                <select
                  id="portfolioManager"
                  value={formData.portfolioManager}
                  onChange={(e) => setFormData({ ...formData, portfolioManager: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-card border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="">No Preference</option>
                  {salespeople.map((person) => (
                    <option key={person.id} value={person.id}>
                      {person.full_name}
                    </option>
                  ))}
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
                type="submit" 
                className="w-full bg-jasmine text-primary hover:bg-jasmine/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
