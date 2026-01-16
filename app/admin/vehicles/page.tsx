"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockUsers, mockVehicles } from "@/lib/mock-data"
import { Plus, Search, Filter, X, Edit2, Trash2 } from "lucide-react"

export default function AdminVehicles() {
  const currentUser = mockUsers[0]
  const [vehicles, setVehicles] = useState(mockVehicles)

  const [searchQuery, setSearchQuery] = useState("")
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all")
  const [priceRangeFilter, setPriceRangeFilter] = useState<string>("all")

  const filteredVehicles = vehicles.filter((vehicle) => {
    if (availabilityFilter !== "all" && vehicle.availability_status !== availabilityFilter) return false
    if (priceRangeFilter !== "all") {
      if (priceRangeFilter === "0-500k" && vehicle.price > 500000) return false
      if (priceRangeFilter === "500k-1m" && (vehicle.price < 500000 || vehicle.price > 1000000)) return false
      if (priceRangeFilter === "1m-5m" && (vehicle.price < 1000000 || vehicle.price > 5000000)) return false
      if (priceRangeFilter === "5m+" && vehicle.price < 5000000) return false
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return vehicle.brand.toLowerCase().includes(query) || vehicle.model.toLowerCase().includes(query)
    }
    return true
  })

  const handleDeleteVehicle = (id: string) => {
    if (confirm("Are you sure you want to delete this vehicle?")) {
      setVehicles(vehicles.filter((v) => v.id !== id))
    }
  }

  return (
    <DashboardLayout currentUser={currentUser}>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-foreground">Vehicle Inventory</h1>
            <p className="text-muted-foreground mt-1">
              {filteredVehicles.length} of {vehicles.length} vehicles
            </p>
          </div>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Add Vehicle
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by brand or model..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Sold">Sold</SelectItem>
                    <SelectItem value="Reserved">Reserved</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceRangeFilter} onValueChange={setPriceRangeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="0-500k">R 0 - R 500K</SelectItem>
                    <SelectItem value="500k-1m">R 500K - R 1M</SelectItem>
                    <SelectItem value="1m-5m">R 1M - R 5M</SelectItem>
                    <SelectItem value="5m+">R 5M+</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {(availabilityFilter !== "all" || priceRangeFilter !== "all" || searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setAvailabilityFilter("all")
                    setPriceRangeFilter("all")
                    setSearchQuery("")
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border/50">
                  <tr>
                    <th className="text-left p-3 font-medium">Vehicle</th>
                    <th className="text-right p-3 font-medium">Price</th>
                    <th className="text-left p-3 font-medium hidden md:table-cell">Mileage</th>
                    <th className="text-left p-3 font-medium hidden lg:table-cell">Details</th>
                    <th className="text-left p-3 font-medium">Status</th>
                    <th className="text-right p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="p-3">
                        <div>
                          <p className="font-medium">
                            {vehicle.brand} {vehicle.model}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {vehicle.year} • {vehicle.body_style}
                          </p>
                        </div>
                      </td>
                      <td className="p-3 text-right font-medium">R {(vehicle.price / 1000).toFixed(0)}K</td>
                      <td className="p-3 hidden md:table-cell">
                        <p className="text-xs">{vehicle.mileage.toLocaleString()} km</p>
                      </td>
                      <td className="p-3 hidden lg:table-cell">
                        <div className="text-xs text-muted-foreground">
                          <p>
                            {vehicle.fuel_type} • {vehicle.transmission}
                          </p>
                          <p>{vehicle.exterior_color}</p>
                        </div>
                      </td>
                      <td className="p-3">
                        <Badge variant="secondary" className="text-xs">
                          {vehicle.availability_status}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2 justify-end">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleDeleteVehicle(vehicle.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {filteredVehicles.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No vehicles match your filters</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
