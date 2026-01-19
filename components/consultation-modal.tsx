"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { createLead } from "@/app/actions/leads"

interface ConsultationModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    additionalInfo: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    console.log('[v0] Submitting consultation request:', formData)

    const result = await createLead({
      name: formData.fullName,
      email: formData.email,
      phone: '',
      message: formData.additionalInfo,
      source: 'consultation_request',
    })

    console.log('[v0] Consultation request result:', result)

    if (result.success) {
      setSubmitStatus({ type: 'success', message: 'Thank you! We will contact you within 24 hours.' })
      setTimeout(() => {
        onClose()
        setFormData({ fullName: '', email: '', additionalInfo: '' })
        setSubmitStatus(null)
      }, 2000)
    } else {
      setSubmitStatus({ type: 'error', message: result.error || 'Failed to submit. Please try again.' })
    }

    setIsSubmitting(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-md bg-card border border-border rounded-sm shadow-2xl overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-muted rounded-sm transition-colors z-10"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-foreground">Schedule a Consultation</h2>
            <p className="text-sm text-muted-foreground">
              We'll be in touch within 24 hours to arrange a suitable time.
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

            {/* Email */}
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

            {/* Additional Information */}
            <div className="space-y-2">
              <Label htmlFor="additionalInfo" className="text-sm text-foreground">
                Additional Information
              </Label>
              <Textarea
                id="additionalInfo"
                placeholder="Tell us about your interests and requirements..."
                value={formData.additionalInfo}
                onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })}
                className="bg-card border-border min-h-[120px] resize-none"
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
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
