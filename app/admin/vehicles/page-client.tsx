"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockUsers } from "@/lib/mock-data"
import { Plus, Search, Filter, X, Edit2, Trash2 } from "lucide-react"
import type { Vehicle } from "@/lib/types"
import { deleteVehicle } from "@/app/actions/vehicles"
import { VehicleFormDialog } from "@/components/admin/vehicle-form-dialog"

interface AdminVehiclesClientProps {
  initialVehicles: Vehicle[]
}

export function AdminVehiclesClient({ initialVehicles }: AdminVehiclesClientProps) {
  const currentUser = mockUsers[0]
  const [vehicles, setVehicles] = useState(initialVehicles)
  const [formOpen, setFormOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null)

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

  const handleDeleteVehicle = async (id: string) => {
    if (confirm("Are you sure you want to delete this vehicle?")) {
      console.log('[v0] Deleting vehicle:', id)
      const result = await deleteVehicle(id)
      
      if (result.success) {
        console.log('[v0] Vehicle deleted successfully')
        setVehicles(vehicles.filter((v) => v.id !== id))
      } else {
        console.error('[v0] Failed to delete vehicle:', result.error)
        alert('Failed to delete vehicle: ' + result.error)
      }
    }
  }

  return (
    <DashboardLayout
      currentUser={currentUser}
      pageTitle="Vehicle Inventory"
      pageSubtext={`${filteredVehicles.length} of ${vehicles.length} vehicles`}
    >
      <div className="space-y-6">
        <div className="flex justify-end">
          <Button 
            className="gap-2"
            onClick={() => {
              setEditingVehicle(null)
              setFormOpen(true)
            }}
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Vehicle</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by brand or model..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div className="grid grid-cols-2 gap-2 flex-1">
                  <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Available">Available</SelectItem>
                      <SelectItem value="Sold">Sold</SelectItem>
                      <SelectItem value="Reserved">Reserved</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={priceRangeFilter} onValueChange={setPriceRangeFilter}>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Price" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="0-500k">Under 500K</SelectItem>
                      <SelectItem value="500k-1m">500K - 1M</SelectItem>
                      <SelectItem value="1m-5m">1M - 5M</SelectItem>
                      <SelectItem value="5m+">5M+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {(availabilityFilter !== "all" || priceRangeFilter !== "all" || searchQuery) && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 flex-shrink-0"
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
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border/50">
                  <tr>
                    <th className="text-left p-3 font-medium">Vehicle Name</th>
                    <th className="text-right p-3 font-medium">Price</th>
                    <th className="text-left p-3 font-medium">Status</th>
                    <th className="text-right p-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVehicles.map((vehicle) => (
                    <tr key={vehicle.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="p-3 sm:p-4">
                        <p className="font-medium">
                          {vehicle.brand} {vehicle.model}
                        </p>
                      </td>
                      <td className="p-3 sm:p-4 text-right font-medium">
                        R {(vehicle.price / 1000).toFixed(0)}K
                      </td>
                      <td className="p-3 sm:p-4">
                        <Badge variant="secondary" className="text-xs">
                          {vehicle.availability_status}
                        </Badge>
                      </td>
                      <td className="p-3 sm:p-4">
                        <div className="flex gap-1 sm:gap-2 justify-end">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => {
                              setEditingVehicle(vehicle)
                              setFormOpen(true)
                            }}
                          >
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

        <VehicleFormDialog
          isOpen={formOpen}
          onClose={() => {
            setFormOpen(false)
            setEditingVehicle(null)
          }}
          vehicle={editingVehicle}
          onSuccess={(vehicle) => {
            if (editingVehicle) {
              setVehicles(vehicles.map(v => v.id === vehicle.id ? vehicle : v))
            } else {
              setVehicles([vehicle, ...vehicles])
            }
          }}
        />
      </div>
    </DashboardLayout>
  )
}
