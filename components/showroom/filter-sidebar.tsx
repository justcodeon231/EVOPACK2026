"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface Filters {
  brands: string[]
  priceRange: { min: string; max: string }
  mileage: string
  transmission: string
  fuelType: string
  yearRange: { min: string; max: string }
}

interface FilterSidebarProps {
  filters: Filters
  onFilterChange: (filters: Filters) => void
}

export function FilterSidebar({ filters, onFilterChange }: FilterSidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const brands = [
    { name: "All", count: 22 },
    { name: "BMW", count: 4 },
    { name: "Ferrari", count: 1 },
    { name: "Ford", count: 1 },
    { name: "Hyundai", count: 2 },
    { name: "Mercedes-Benz", count: 3 },
    { name: "Porsche", count: 2 },
  ]

  const handleBrandToggle = (brand: string) => {
    if (brand === "All") {
      onFilterChange({ ...filters, brands: [] })
    } else {
      const newBrands = filters.brands.includes(brand)
        ? filters.brands.filter((b) => b !== brand)
        : [...filters.brands, brand]
      onFilterChange({ ...filters, brands: newBrands })
    }
  }

  const handleReset = () => {
    onFilterChange({
      brands: [],
      priceRange: { min: "", max: "" },
      mileage: "",
      transmission: "",
      fuelType: "",
      yearRange: { min: "", max: "" },
    })
  }

  const CollapsibleSection = ({ title, children }: { title: string; children: React.ReactNode }) => {
    const [isExpanded, setIsExpanded] = useState(true)

    return (
      <div className="space-y-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-sm font-medium text-foreground hover:text-accent transition-colors"
        >
          <span>{title}</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        {isExpanded && <div>{children}</div>}
      </div>
    )
  }

  const FilterContent = () => (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-sm uppercase tracking-widest font-medium text-foreground">Refine Search</h3>
        <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs text-accent hover:text-accent/80">
          Reset All
        </Button>
      </div>

      <div className="space-y-8">
        {/* Brand Filter */}
        <CollapsibleSection title="Select Brand">
          <div className="space-y-2">
            {brands.map((brand) => (
              <button
                key={brand.name}
                onClick={() => handleBrandToggle(brand.name)}
                className={`w-full flex items-center justify-between p-3 rounded-sm border transition-colors ${
                  brand.name === "All" && filters.brands.length === 0
                    ? "bg-accent/10 border-accent text-foreground"
                    : filters.brands.includes(brand.name)
                      ? "bg-accent/10 border-accent text-foreground"
                      : "bg-card border-border hover:border-accent/50 text-muted-foreground"
                }`}
              >
                <span className="text-sm">{brand.name}</span>
                <span className="text-xs">{brand.count}</span>
              </button>
            ))}
          </div>
        </CollapsibleSection>

        {/* Price Filter */}
        <CollapsibleSection title="Pricing">
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="min-price" className="text-xs text-muted-foreground">
                Min
              </Label>
              <select
                id="min-price"
                value={filters.priceRange.min}
                onChange={(e) =>
                  onFilterChange({ ...filters, priceRange: { ...filters.priceRange, min: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm bg-card border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">No minimum</option>
                <option value="250000">R 250,000</option>
                <option value="500000">R 500,000</option>
                <option value="1000000">R 1,000,000</option>
                <option value="2000000">R 2,000,000</option>
                <option value="5000000">R 5,000,000</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-price" className="text-xs text-muted-foreground">
                Max
              </Label>
              <select
                id="max-price"
                value={filters.priceRange.max}
                onChange={(e) =>
                  onFilterChange({ ...filters, priceRange: { ...filters.priceRange, max: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm bg-card border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">No maximum</option>
                <option value="500000">R 500,000</option>
                <option value="1000000">R 1,000,000</option>
                <option value="2000000">R 2,000,000</option>
                <option value="5000000">R 5,000,000</option>
                <option value="10000000">R 10,000,000</option>
              </select>
            </div>
          </div>
        </CollapsibleSection>

        {/* Year Range Filter */}
        <CollapsibleSection title="Year Range">
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="min-year" className="text-xs text-muted-foreground">
                From
              </Label>
              <select
                id="min-year"
                value={filters.yearRange.min}
                onChange={(e) =>
                  onFilterChange({ ...filters, yearRange: { ...filters.yearRange, min: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm bg-card border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">Any year</option>
                {Array.from({ length: 15 }, (_, i) => 2025 - i).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-year" className="text-xs text-muted-foreground">
                To
              </Label>
              <select
                id="max-year"
                value={filters.yearRange.max}
                onChange={(e) =>
                  onFilterChange({ ...filters, yearRange: { ...filters.yearRange, max: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm bg-card border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
              >
                <option value="">Any year</option>
                {Array.from({ length: 15 }, (_, i) => 2025 - i).map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CollapsibleSection>

        {/* Mileage Filter */}
        <CollapsibleSection title="Mileage">
          <div className="space-y-2">
            {["Any", "Under 10,000 km", "Under 25,000 km", "Under 50,000 km", "Under 100,000 km"].map((option) => (
              <button
                key={option}
                onClick={() => onFilterChange({ ...filters, mileage: option === "Any" ? "" : option })}
                className={`w-full flex items-center justify-between p-3 rounded-sm border transition-colors text-sm text-left ${
                  (option === "Any" && !filters.mileage) || filters.mileage === option
                    ? "bg-accent/10 border-accent text-foreground"
                    : "bg-card border-border hover:border-accent/50 text-muted-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </CollapsibleSection>

        {/* Transmission Filter */}
        <CollapsibleSection title="Transmission">
          <div className="space-y-2">
            {["Any", "Automatic", "Manual"].map((option) => (
              <button
                key={option}
                onClick={() => onFilterChange({ ...filters, transmission: option === "Any" ? "" : option })}
                className={`w-full flex items-center justify-between p-3 rounded-sm border transition-colors text-sm text-left ${
                  (option === "Any" && !filters.transmission) || filters.transmission === option
                    ? "bg-accent/10 border-accent text-foreground"
                    : "bg-card border-border hover:border-accent/50 text-muted-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </CollapsibleSection>

        {/* Fuel Type Filter */}
        <CollapsibleSection title="Fuel Type">
          <div className="space-y-2">
            {["Any", "Petrol", "Diesel", "Hybrid", "Electric"].map((option) => (
              <button
                key={option}
                onClick={() => onFilterChange({ ...filters, fuelType: option === "Any" ? "" : option })}
                className={`w-full flex items-center justify-between p-3 rounded-sm border transition-colors text-sm text-left ${
                  (option === "Any" && !filters.fuelType) || filters.fuelType === option
                    ? "bg-accent/10 border-accent text-foreground"
                    : "bg-card border-border hover:border-accent/50 text-muted-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </CollapsibleSection>
      </div>
    </>
  )

  return (
    <>
      <div className="lg:hidden mb-6">
        <Button onClick={() => setIsOpen(!isOpen)} variant="outline" className="w-full border-border hover:bg-muted">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mr-2"
          >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="14" y2="18" />
          </svg>
          Filters
        </Button>
      </div>

      <aside className="hidden lg:block w-full lg:w-64 space-y-8 sticky top-24 h-fit">
        <FilterContent />
      </aside>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-primary/50 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="relative w-full max-h-[80vh] bg-background rounded-t-lg p-6 overflow-y-auto">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 hover:bg-muted rounded-sm transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <FilterContent />
          </div>
        </div>
      )}
    </>
  )
}
