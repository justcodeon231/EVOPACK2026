'use client'

import { useState, useMemo } from 'react'
import { FilterSidebar } from '@/components/showroom/filter-sidebar'
import { Card } from '@/components/ui/card'
import Link from 'next/link'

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

interface ShowroomClientProps {
  vehicles: Vehicle[]
  availableBrands: string[]
}

export function ShowroomClient({ vehicles, availableBrands }: ShowroomClientProps) {
  const [filters, setFilters] = useState({
    brands: [] as string[],
    priceRange: { min: '', max: '' },
    mileage: '',
    transmission: '',
    fuelType: '',
    yearRange: { min: '', max: '' },
  })
  const [sortBy, setSortBy] = useState('featured')

  const filteredAndSortedVehicles = useMemo(() => {
    let filtered = vehicles

    // Brand filter
    if (filters.brands.length > 0) {
      filtered = filtered.filter((v) => filters.brands.includes(v.brand))
    }

    // Price range filter
    if (filters.priceRange.min) {
      filtered = filtered.filter((v) => v.price >= parseInt(filters.priceRange.min))
    }
    if (filters.priceRange.max) {
      filtered = filtered.filter((v) => v.price <= parseInt(filters.priceRange.max))
    }

    // Year range filter
    if (filters.yearRange.min) {
      filtered = filtered.filter((v) => v.year >= parseInt(filters.yearRange.min))
    }
    if (filters.yearRange.max) {
      filtered = filtered.filter((v) => v.year <= parseInt(filters.yearRange.max))
    }

    // Mileage filter
    if (filters.mileage && filters.mileage !== 'Any') {
      const mileageLimit = parseInt(filters.mileage.replace(/\D/g, ''))
      filtered = filtered.filter((v) => v.mileage < mileageLimit)
    }

    // Transmission filter
    if (filters.transmission) {
      filtered = filtered.filter((v) => v.transmission === filters.transmission)
    }

    // Fuel type filter
    if (filters.fuelType) {
      filtered = filtered.filter((v) => v.fuel_type === filters.fuelType)
    }

    // Sorting
    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'mileage-asc':
        sorted.sort((a, b) => a.mileage - b.mileage)
        break
      case 'year-desc':
        sorted.sort((a, b) => b.year - a.year)
        break
      case 'year-asc':
        sorted.sort((a, b) => a.year - b.year)
        break
      default:
        // Featured - sort by newest first
        sorted.sort((a, b) => {
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        })
        break
    }

    return sorted
  }, [vehicles, filters, sortBy])

  // Show first 3 as featured
  const featuredVehicles = filteredAndSortedVehicles.slice(0, 3)
  const regularVehicles = filteredAndSortedVehicles.slice(3)

  return (
    <section className="py-8 md:py-12 lg:py-16">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-12">
          {/* Filter Sidebar - visible on all screens */}
          <FilterSidebar filters={filters} onFilterChange={setFilters} availableBrands={availableBrands} />

          {/* Vehicle Grid */}
          <div className="flex-1 space-y-12">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-sm text-muted-foreground">
                  Showing {filteredAndSortedVehicles.length} of {vehicles.length} Vehicles
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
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

            {/* Featured Collection */}
            {featuredVehicles.length > 0 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl text-foreground">
                    The EvoPack Edit
                  </h2>
                  <p className="text-sm text-muted-foreground mt-2">Featured collection</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {featuredVehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))}
                </div>
              </div>
            )}

            {/* Full Archive */}
            {regularVehicles.length > 0 && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl text-muted-foreground">Full Archive</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {regularVehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))}
                </div>
              </div>
            )}

            {filteredAndSortedVehicles.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  No vehicles match your current filters
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link href={`/vehicle/${vehicle.id}`}>
      <Card className="group overflow-hidden border-border hover:border-accent/50 transition-all duration-300 h-full">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={vehicle.image_url || '/placeholder.svg'}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4">
            <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider">
              {vehicle.brand}
            </span>
          </div>
          {vehicle.condition === 'Excellent' && (
            <div className="absolute top-4 right-4">
              <span className="inline-block px-3 py-1 bg-accent text-primary text-xs font-medium uppercase tracking-wider">
                Pristine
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
              <span>{vehicle.mileage.toLocaleString()} km</span>
              <span>•</span>
              <span>{vehicle.fuel_type}</span>
              <span>•</span>
              <span>{vehicle.transmission}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex items-center justify-between">
            <div className="text-2xl font-serif text-foreground">
              R {vehicle.price.toLocaleString()}
            </div>
            <span className="text-xs text-accent uppercase tracking-wider group-hover:underline">
              View Details
            </span>
          </div>
        </div>
      </Card>
    </Link>
  )
}
