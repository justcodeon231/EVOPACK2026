"use client"

import React from "react"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { createVehicle, updateVehicle } from "@/app/actions/vehicles"
import type { Vehicle } from "@/lib/types"
import { ImageUpload } from "./image-upload"

interface VehicleFormDialogProps {
  isOpen: boolean
  onClose: () => void
  vehicle?: Vehicle | null
  onSuccess: (vehicle: Vehicle) => void
}

export function VehicleFormDialog({ isOpen, onClose, vehicle, onSuccess }: VehicleFormDialogProps) {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    price: 0,
    mileage: 0,
    fuel_type: "Petrol",
    transmission: "Automatic",
    drive_type: "RWD",
    body_style: "Sedan",
    exterior_color: "",
    interior_color: "",
    engine: "",
    power: "",
    seats: 5,
    doors: 4,
    condition: "Excellent",
    service_history: "",
    previous_owners: 0,
    warranty: "",
    availability_status: "Available",
    image_url: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  // Update form data when vehicle prop changes
  useEffect(() => {
    if (vehicle) {
      setFormData({
        brand: vehicle.brand || "",
        model: vehicle.model || "",
        year: vehicle.year || new Date().getFullYear(),
        price: vehicle.price || 0,
        mileage: vehicle.mileage || 0,
        fuel_type: vehicle.fuel_type || "Petrol",
        transmission: vehicle.transmission || "Automatic",
        drive_type: vehicle.drive_type || "RWD",
        body_style: vehicle.body_style || "Sedan",
        exterior_color: vehicle.exterior_color || "",
        interior_color: vehicle.interior_color || "",
        engine: vehicle.engine || "",
        power: vehicle.power || "",
        seats: vehicle.seats || 5,
        doors: vehicle.doors || 4,
        condition: vehicle.condition || "Excellent",
        service_history: vehicle.service_history || "",
        previous_owners: vehicle.previous_owners || 0,
        warranty: vehicle.warranty || "",
        availability_status: vehicle.availability_status || "Available",
        image_url: vehicle.image_url || "",
      })
    } else {
      // Reset form for new vehicle
      setFormData({
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        price: 0,
        mileage: 0,
        fuel_type: "Petrol",
        transmission: "Automatic",
        drive_type: "RWD",
        body_style: "Sedan",
        exterior_color: "",
        interior_color: "",
        engine: "",
        power: "",
        seats: 5,
        doors: 4,
        condition: "Excellent",
        service_history: "",
        previous_owners: 0,
        warranty: "",
        availability_status: "Available",
        image_url: "",
      })
    }
  }, [vehicle, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    console.log('[v0] Submitting vehicle form:', formData)

    const result = vehicle
      ? await updateVehicle(vehicle.id, formData)
      : await createVehicle(formData)

    console.log('[v0] Vehicle form result:', result)

    if (result.success && result.data) {
      onSuccess(result.data)
      onClose()
      setFormData({
        brand: "",
        model: "",
        year: new Date().getFullYear(),
        price: 0,
        mileage: 0,
        fuel_type: "Petrol",
        transmission: "Automatic",
        drive_type: "RWD",
        body_style: "Sedan",
        exterior_color: "",
        interior_color: "",
        engine: "",
        power: "",
        seats: 5,
        doors: 4,
        condition: "Excellent",
        service_history: "",
        previous_owners: 0,
        warranty: "",
        availability_status: "Available",
        image_url: "",
      })
    } else {
      setError(result.error || "Failed to save vehicle")
    }

    setIsSubmitting(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{vehicle ? "Edit Vehicle" : "Add New Vehicle"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (R)</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="mileage">Mileage (km)</Label>
              <Input
                id="mileage"
                type="number"
                value={formData.mileage}
                onChange={(e) => setFormData({ ...formData, mileage: parseInt(e.target.value) })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="fuel_type">Fuel Type</Label>
              <Select
                value={formData.fuel_type}
                onValueChange={(value) => setFormData({ ...formData, fuel_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Petrol">Petrol</SelectItem>
                  <SelectItem value="Diesel">Diesel</SelectItem>
                  <SelectItem value="Electric">Electric</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="body_style">Body Style</Label>
              <Select
                value={formData.body_style}
                onValueChange={(value) => setFormData({ ...formData, body_style: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sedan">Sedan</SelectItem>
                  <SelectItem value="SUV">SUV</SelectItem>
                  <SelectItem value="Coupe">Coupe</SelectItem>
                  <SelectItem value="Convertible">Convertible</SelectItem>
                  <SelectItem value="Hatchback">Hatchback</SelectItem>
                  <SelectItem value="Bakkie">Bakkie</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="drive_type">Drive Type</Label>
              <Select
                value={formData.drive_type}
                onValueChange={(value) => setFormData({ ...formData, drive_type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="FWD">FWD</SelectItem>
                  <SelectItem value="RWD">RWD</SelectItem>
                  <SelectItem value="AWD">AWD</SelectItem>
                  <SelectItem value="4WD">4WD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="exterior_color">Exterior Color</Label>
              <Input
                id="exterior_color"
                value={formData.exterior_color}
                onChange={(e) => setFormData({ ...formData, exterior_color: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interior_color">Interior Color</Label>
              <Input
                id="interior_color"
                value={formData.interior_color}
                onChange={(e) => setFormData({ ...formData, interior_color: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="engine">Engine</Label>
              <Input
                id="engine"
                value={formData.engine}
                onChange={(e) => setFormData({ ...formData, engine: e.target.value })}
                placeholder="e.g., 2.0L Turbo I4"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="power">Power</Label>
              <Input
                id="power"
                value={formData.power}
                onChange={(e) => setFormData({ ...formData, power: e.target.value })}
                placeholder="e.g., 300hp / 400Nm"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="seats">Seats</Label>
              <Input
                id="seats"
                type="number"
                value={formData.seats}
                onChange={(e) => setFormData({ ...formData, seats: parseInt(e.target.value) })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="doors">Doors</Label>
              <Input
                id="doors"
                type="number"
                value={formData.doors}
                onChange={(e) => setFormData({ ...formData, doors: parseInt(e.target.value) })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="previous_owners">Previous Owners</Label>
              <Input
                id="previous_owners"
                type="number"
                value={formData.previous_owners}
                onChange={(e) => setFormData({ ...formData, previous_owners: parseInt(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="condition">Condition</Label>
            <Select
              value={formData.condition}
              onValueChange={(value) => setFormData({ ...formData, condition: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Excellent">Excellent</SelectItem>
                <SelectItem value="Very Good">Very Good</SelectItem>
                <SelectItem value="Good">Good</SelectItem>
                <SelectItem value="Fair">Fair</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service_history">Service History</Label>
            <Textarea
              id="service_history"
              value={formData.service_history}
              onChange={(e) => setFormData({ ...formData, service_history: e.target.value })}
              placeholder="Full service history available..."
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="warranty">Warranty</Label>
            <Input
              id="warranty"
              value={formData.warranty}
              onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
              placeholder="e.g., 3 Year / 100,000km Manufacturer Warranty"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="availability_status">Availability Status</Label>
            <Select
              value={formData.availability_status}
              onValueChange={(value) => setFormData({ ...formData, availability_status: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Sold">Sold</SelectItem>
                <SelectItem value="Reserved">Reserved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Vehicle Image</Label>
            <ImageUpload
              currentImage={formData.image_url}
              onImageChange={(url) => setFormData({ ...formData, image_url: url })}
            />
          </div>

          {error && (
            <div className="p-3 rounded-sm text-sm bg-red-500/10 text-red-600 border border-red-500/20">
              {error}
            </div>
          )}

          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : vehicle ? "Update Vehicle" : "Add Vehicle"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
