import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export function FeaturedCollection() {
  const vehicles = [
    {
      id: 2,
      brand: "BMW",
      model: "M4 Competition",
      year: 2023,
      price: "R 2,150,000",
      mileage: "4,500 km",
      fuel: "Petrol",
      image: "/assets/vehicles/bmw-m4-grey.jpg",
      badge: "Available Now",
    },
    {
      id: 3,
      brand: "Ferrari",
      model: "SF90 Stradale",
      year: 2023,
      price: "R 14,500,000",
      mileage: "850 km",
      fuel: "Hybrid",
      image: "/assets/vehicles/ferrari-sf90-red.avif",
      badge: "Exclusive",
    },
    {
      id: 1,
      brand: "BMW",
      model: "1 Series",
      year: 2021,
      price: "R 450,000",
      mileage: "48,000 km",
      fuel: "Petrol",
      image: "/assets/vehicles/bmw-1-series-black.jpg",
      badge: "Available Now",
    },
  ]

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-accent font-medium">Current Selection</span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground">The EvoPack Edit</h2>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                A carefully curated selection representing exceptional value and distinction
              </p>
            </div>
            <Button
              variant="outline"
              asChild
              className="border-border hover:bg-muted self-start md:self-auto bg-transparent"
            >
              <Link href="/showroom">View All Vehicles</Link>
            </Button>
          </div>

          {/* Vehicle Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle) => (
              <Link key={vehicle.id} href={`/vehicle/${vehicle.id}`}>
                <Card className="group overflow-hidden border-border hover:border-accent/50 transition-all duration-300">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img
                      src={vehicle.image || "/placeholder.svg"}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider">
                        {vehicle.brand}
                      </span>
                    </div>
                    {vehicle.badge && (
                      <div className="absolute top-4 right-4">
                        <span className="inline-block px-3 py-1 bg-accent text-primary text-xs font-medium uppercase tracking-wider">
                          {vehicle.badge}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="font-serif text-2xl text-foreground group-hover:text-accent transition-colors">
                        {vehicle.model}
                      </h3>
                      <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
                        <span>{vehicle.mileage}</span>
                        <span>•</span>
                        <span>{vehicle.fuel}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <div className="text-2xl font-serif text-foreground">{vehicle.price}</div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
