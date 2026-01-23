'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { VehicleGallery } from '@/components/vehicle/vehicle-gallery'
import { RequestViewingModal } from '@/components/vehicle/request-viewing-modal'
import { FinancingPartnersMarquee } from '@/components/financing-partners-marquee'
import { WhatsAppFloat } from '@/components/whatsapp-float'

type Vehicle = {
  id: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  fuel_type: string
  transmission: string
  drive_type?: string
  body_style: string
  exterior_color: string
  interior_color: string
  engine: string
  power: string
  seats: number
  doors: number
  condition: string
  service_history?: string
  previous_owners: number
  warranty?: string
  availability_status: string
  image_url?: string
  created_at: string
  updated_at: string
}

interface VehicleDetailClientProps {
  vehicle: Vehicle
}

export function VehicleDetailClient({ vehicle }: VehicleDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Parse images - if image_url field exists use it, otherwise use placeholder
  const images = vehicle.image_url ? [vehicle.image_url] : ['/placeholder.svg']

  // For now, show empty features - can be added later
  const features: string[] = []

  // Build specifications from vehicle data
  const specifications = [
    { label: 'Year', value: vehicle.year.toString() },
    { label: 'Mileage', value: `${vehicle.mileage.toLocaleString()} km` },
    { label: 'Fuel Type', value: vehicle.fuel_type },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Drive Type', value: vehicle.drive_type || 'N/A' },
    { label: 'Body Style', value: vehicle.body_style },
    { label: 'Exterior Color', value: vehicle.exterior_color },
    { label: 'Interior Color', value: vehicle.interior_color },
    { label: 'Engine', value: vehicle.engine },
    { label: 'Power', value: vehicle.power },
    { label: 'Seats', value: vehicle.seats.toString() },
    { label: 'Doors', value: vehicle.doors.toString() },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-16 md:pt-20">
        <section className="py-8 md:py-12 border-b border-border">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <div className="flex flex-col gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-widest text-accent font-medium">
                    {vehicle.brand}
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{vehicle.year}</span>
                </div>
                <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">
                  {vehicle.model}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>{vehicle.mileage.toLocaleString()} km</span>
                  <span>•</span>
                  <span>{vehicle.fuel_type}</span>
                  <span>•</span>
                  <span>{vehicle.transmission}</span>
                </div>
              </div>
              <div className="md:hidden space-y-4 pb-4">
                <div className="text-3xl font-serif text-foreground">
                  R {vehicle.price.toLocaleString()}
                </div>
              </div>
              {/* Desktop price and CTA */}
              <div className="hidden md:flex md:flex-row md:items-center md:justify-between">
                <div className="text-4xl font-serif text-foreground">
                  R {vehicle.price.toLocaleString()}
                </div>
                <Button
                  onClick={() => setIsModalOpen(true)}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Discuss This Vehicle
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
              <div className="lg:col-span-2">
                <VehicleGallery
                  images={images}
                  vehicleName={`${vehicle.brand} ${vehicle.model}`}
                />
              </div>

              {/* Quick Info */}
              <div className="space-y-6 md:space-y-8">
                <div className="p-4 md:p-6 bg-muted/30 rounded-sm space-y-4">
                  <h3 className="font-serif text-lg md:text-xl text-foreground">
                    Vehicle Highlights
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-sm text-muted-foreground">Condition</span>
                      <span className="text-sm font-medium text-foreground">{vehicle.condition}</span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-sm text-muted-foreground">Service History</span>
                      <span className="text-sm font-medium text-foreground">
                        {vehicle.service_history || 'Available'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2 border-b border-border">
                      <span className="text-sm text-muted-foreground">Previous Owners</span>
                      <span className="text-sm font-medium text-foreground">
                        {vehicle.previous_owners}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-sm text-muted-foreground">Warranty</span>
                      <span className="text-sm font-medium text-foreground">
                        {vehicle.warranty || 'Available'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 md:p-6 bg-card border border-border rounded-sm space-y-4">
                  <h3 className="font-serif text-lg md:text-xl text-foreground">
                    Financing Available
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We partner with leading financial institutions to offer tailored financing
                    solutions from 2.5% APR.
                  </p>
                  <Button
                    variant="outline"
                    className="w-full border-border hover:bg-muted bg-transparent"
                    asChild
                  >
                    <Link href="/financing">Calculate Payments</Link>
                  </Button>
                </div>

                <div className="p-4 md:p-6 bg-card border border-border rounded-sm space-y-4">
                  <h3 className="font-serif text-lg md:text-xl text-foreground">Contact Us</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-accent flex-shrink-0"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span className="text-muted-foreground break-all">
                        +27 (0) 11 234 5678
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-accent flex-shrink-0"
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                      <span className="text-muted-foreground break-all">
                        enquiries@evopack.co.za
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specifications */}
        {specifications.length > 0 && (
          <section className="py-8 md:py-12">
            <div className="container mx-auto px-4 md:px-6 lg:px-12">
              <div className="max-w-4xl space-y-6">
                <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                  Specifications
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {specifications.map((spec, index) => (
                    <div key={index} className="p-4 bg-muted/30 rounded-sm">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                        {spec.label}
                      </p>
                      <p className="text-sm font-medium text-foreground">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Features */}
        {features.length > 0 && (
          <section className="py-8 md:py-12 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6 lg:px-12">
              <div className="max-w-4xl space-y-6">
                <h2 className="font-serif text-2xl md:text-3xl text-foreground">
                  Key Features
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {features.map((feature: string, index: number) => (
                    <div key={index} className="flex items-center gap-2">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-accent flex-shrink-0"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <FinancingPartnersMarquee
          showHeading={true}
          heading="Flexible Financing Available"
          subheading="Bespoke solutions from 2.5% APR with flexible terms"
        />

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center space-y-4 md:space-y-6">
              <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl">
                Interested in this vehicle?
              </h2>
              <p className="text-base md:text-lg text-primary-foreground/80">
                Schedule a private viewing to experience this exceptional vehicle firsthand.
              </p>
              <Button
                onClick={() => setIsModalOpen(true)}
                size="lg"
                className="bg-accent text-primary hover:bg-accent/90 w-full md:w-auto"
              >
                Discuss This Vehicle
              </Button>
            </div>
          </div>
        </section>
      </main>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border p-4">
        <Button
          onClick={() => setIsModalOpen(true)}
          size="lg"
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Discuss This Vehicle
        </Button>
      </div>

      <Footer />
      <WhatsAppFloat />

      <RequestViewingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        vehicleName={`${vehicle.brand} ${vehicle.model}`}
        vehicleImage={images[0]}
        vehiclePrice={`R ${vehicle.price.toLocaleString()}`}
        vehicleId={vehicle.id}
      />
    </div>
  )
}
