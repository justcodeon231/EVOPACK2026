"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FilterSidebar } from "@/components/showroom/filter-sidebar"
import { VehicleGrid } from "@/components/showroom/vehicle-grid"
import { ScrollToTopButton } from "@/components/scroll-to-top-button"
import { FinancingPartnersMarquee } from "@/components/financing-partners-marquee"

export default function ShowroomPage() {
  const [filters, setFilters] = useState({
    brands: [] as string[],
    priceRange: { min: "", max: "" },
    mileage: "",
    transmission: "",
    fuelType: "",
    yearRange: { min: "", max: "" },
  })
  const [sortBy, setSortBy] = useState("featured")

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative bg-primary text-primary-foreground py-16 md:py-20 mt-16 md:mt-20">
        <div className="container mx-auto px-4 md:px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-accent font-medium">Complete Archive</span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mt-3 md:mt-4 mb-4 md:mb-6">
              Discover Excellence
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/80 leading-relaxed">
              Each vehicle in our collection has been carefully selected for its exceptional quality, provenance, and
              distinctive character.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-12 lg:py-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-12">
            <div className="hidden lg:block">
              <FilterSidebar filters={filters} onFilterChange={setFilters} />
            </div>

            {/* Vehicle Grid */}
            <div className="flex-1">
              <VehicleGrid filters={filters} sortBy={sortBy} onSortChange={setSortBy} />
            </div>
          </div>
        </div>
      </section>

      <FinancingPartnersMarquee
        showHeading={true}
        heading="Bespoke Finance Available Through"
        subheading="Tailored solutions from 2.5% APR"
      />

      {/* Scroll to Top Button */}
      <ScrollToTopButton />

      <Footer />
    </div>
  )
}
