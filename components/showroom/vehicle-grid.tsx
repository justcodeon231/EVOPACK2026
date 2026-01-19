"use client"

import { useMemo } from "react"
import { Card } from "@/components/ui/card"
import Link from "next/link"

interface Vehicle {
  id: number
  brand: string
  model: string
  year: number
  price: number
  priceDisplay: string
  mileage: number
  mileageDisplay: string
  fuel: string
  transmission: string
  image: string
  badge?: string
  collection?: string
}

interface VehicleGridProps {
  filters: {
    brands: string[]
    priceRange: { min: string; max: string }
    mileage: string
    transmission: string
    fuelType: string
    yearRange: { min: string; max: string }
  }
  sortBy: string
  onSortChange: (sort: string) => void
}

const allVehicles: Vehicle[] = [
  {
    id: 1,
    brand: "BMW",
    model: "1 Series",
    year: 2021,
    price: 450000,
    priceDisplay: "R 450,000",
    mileage: 48000,
    mileageDisplay: "48,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
    badge: "Available Now",
    collection: "EvoPack Edit",
  },
  {
    id: 2,
    brand: "BMW",
    model: "M4",
    year: 2023,
    price: 2150000,
    priceDisplay: "R 2,150,000",
    mileage: 4500,
    mileageDisplay: "4,500 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
    badge: "Featured",
    collection: "EvoPack Edit",
  },
  {
    id: 3,
    brand: "BMW",
    model: "M4",
    year: 2024,
    price: 2350000,
    priceDisplay: "R 2,350,000",
    mileage: 1200,
    mileageDisplay: "1,200 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
    badge: "New Arrival",
    collection: "EvoPack Edit",
  },
  {
    id: 4,
    brand: "BMW",
    model: "X5",
    year: 2020,
    price: 1100000,
    priceDisplay: "R 1,100,000",
    mileage: 75000,
    mileageDisplay: "75,000 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
  },
  {
    id: 5,
    brand: "Ferrari",
    model: "SF90 Stradale",
    year: 2023,
    price: 14500000,
    priceDisplay: "R 14,500,000",
    mileage: 850,
    mileageDisplay: "850 km",
    fuel: "Hybrid",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
    badge: "Exclusive",
    collection: "EvoPack Edit",
  },
  {
    id: 6,
    brand: "Ford",
    model: "Ranger",
    year: 2023,
    price: 1200000,
    priceDisplay: "R 1,200,000",
    mileage: 5600,
    mileageDisplay: "5,600 km",
    fuel: "Diesel",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
  },
  {
    id: 7,
    brand: "Mercedes-Benz",
    model: "AMG GT",
    year: 2022,
    price: 3200000,
    priceDisplay: "R 3,200,000",
    mileage: 12000,
    mileageDisplay: "12,000 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
  },
  {
    id: 8,
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2023,
    price: 4800000,
    priceDisplay: "R 4,800,000",
    mileage: 2300,
    mileageDisplay: "2,300 km",
    fuel: "Petrol",
    transmission: "Automatic",
    image: "/placeholder.svg?height=600&width=800",
    badge: "Featured",
  },
]

export function VehicleGrid({ filters, sortBy, onSortChange }: VehicleGridProps) {
  const filteredAndSortedVehicles = useMemo(() => {
    let filtered = allVehicles

    // Brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter((v) => filters.brands.includes(v.brand))
    }

    // Price range filter
    if (filters.priceRange.min) {
      filtered = filtered.filter((v) => v.price >= Number.parseInt(filters.priceRange.min))
    }
    if (filters.priceRange.max) {
      filtered = filtered.filter((v) => v.price <= Number.parseInt(filters.priceRange.max))
    }

    // Year range filter
    if (filters.yearRange.min) {
      filtered = filtered.filter((v) => v.year >= Number.parseInt(filters.yearRange.min))
    }
    if (filters.yearRange.max) {
      filtered = filtered.filter((v) => v.year <= Number.parseInt(filters.yearRange.max))
    }

    // Mileage filter
    if (filters.mileage && filters.mileage !== "Any") {
      const mileageLimit = Number.parseInt(filters.mileage.replace(/\D/g, ""))
      filtered = filtered.filter((v) => v.mileage < mileageLimit)
    }

    // Transmission filter
    if (filters.transmission) {
      filtered = filtered.filter((v) => v.transmission === filters.transmission)
    }

    // Fuel type filter
    if (filters.fuelType) {
      filtered = filtered.filter((v) => v.fuel === filters.fuelType)
    }

    // Sorting
    const sorted = [...filtered]
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price)
        break
      case "mileage-asc":
        sorted.sort((a, b) => a.mileage - b.mileage)
        break
      case "year-desc":
        sorted.sort((a, b) => b.year - a.year)
        break
      case "year-asc":
        sorted.sort((a, b) => a.year - b.year)
        break
      default:
        // Featured/default - keep original order with featured items first
        break
    }

    return sorted
  }, [filters, sortBy])

  const evoPack = filteredAndSortedVehicles.filter((v) => v.collection === "EvoPack Edit")
  const fullArchive = filteredAndSortedVehicles.filter((v) => !v.collection)

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            Showing {filteredAndSortedVehicles.length} of {allVehicles.length} Vehicles
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="px-4 py-2 text-sm bg-card border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="year-desc">Year: Newest</option>
            <option value="year-asc">Year: Oldest</option>
            <option value="mileage-asc">Mileage: Low to High</option>
          </select>
        </div>
      </div>

      {/* The EvoPack Edit Collection */}
      {evoPack.length > 0 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground">The EvoPack Edit</h2>
            <p className="text-sm text-muted-foreground mt-2">Featured collection</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {evoPack.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      )}

      {/* Full Archive */}
      {fullArchive.length > 0 && (
        <div className="space-y-6">
          <div>
            <h2 className="font-serif text-2xl text-muted-foreground">Full Archive</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {fullArchive.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      )}

      {filteredAndSortedVehicles.length === 0 && (
        <div className="text-center py-16">
          <p className="text-lg text-muted-foreground">No vehicles match your current filters</p>
        </div>
      )}
    </div>
  )
}

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link href={`/vehicle/${vehicle.id}`}>
      <Card className="group overflow-hidden border-border hover:border-accent/50 transition-all duration-300 h-full">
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
          <div className="absolute bottom-4 right-4">
            <span className="inline-block px-3 py-1 bg-card/90 backdrop-blur-sm text-foreground text-xs font-medium">
              {vehicle.year}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="font-serif text-2xl text-foreground group-hover:text-accent transition-colors">
              {vehicle.model}
            </h3>
            <div className="flex items-center flex-wrap gap-x-3 gap-y-1 mt-2 text-sm text-muted-foreground">
              <span>{vehicle.mileageDisplay}</span>
              <span>•</span>
              <span>{vehicle.fuel}</span>
              <span>•</span>
              <span>{vehicle.transmission}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between">
            <div className="text-2xl font-serif text-foreground">{vehicle.priceDisplay}</div>
            <span className="text-xs text-accent uppercase tracking-wider group-hover:underline">View Details</span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
