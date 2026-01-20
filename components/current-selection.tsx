import { Card } from "@/components/ui/card"
import Link from "next/link"

type Vehicle = {
  id: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  fuel_type: string
  image_url?: string
  condition: string
}

interface CurrentSelectionProps {
  vehicles: Vehicle[]
}

export function CurrentSelection({ vehicles }: CurrentSelectionProps) {
  if (vehicles.length === 0) {
    return null
  }

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="space-y-8 md:space-y-12">
          <div className="space-y-3 md:space-y-4 max-w-2xl">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground">Current Selection</h2>
            <p className="text-base md:text-lg text-muted-foreground text-pretty leading-relaxed">
              A carefully curated selection representing exceptional value and distinction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6">
            {vehicles.map((vehicle, index) => (
              <Link
                key={vehicle.id}
                href={`/vehicle/${vehicle.id}`}
                className="block group overflow-hidden border-border hover:border-accent/50 transition-all duration-300 opacity-0 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={vehicle.image_url || "/placeholder.svg"}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 md:top-4 left-3 md:left-4">
                    <span className="inline-block px-2 md:px-3 py-1 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider">
                      {vehicle.brand}
                    </span>
                  </div>
                  {vehicle.condition === 'Excellent' && (
                    <div className="absolute top-3 md:top-4 right-3 md:right-4">
                      <span className="inline-block px-2 md:px-3 py-1 bg-accent text-primary text-xs font-medium uppercase tracking-wider">
                        Pristine
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 md:p-6 space-y-3 md:space-y-4">
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-foreground group-hover:text-accent transition-colors">
                      {vehicle.model}
                    </h3>
                    <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                      <span>{vehicle.mileage.toLocaleString()} km</span>
                      <span>•</span>
                      <span>{vehicle.fuel_type}</span>
                    </div>
                  </div>

                  <div className="pt-3 md:pt-4 border-t border-border">
                    <div className="text-xl md:text-2xl font-serif text-foreground">R {vehicle.price.toLocaleString()}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
