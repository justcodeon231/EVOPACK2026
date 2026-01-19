"use client"

import { useState } from "react"

interface VehicleGalleryProps {
  images: string[]
  vehicleName: string
}

export function VehicleGallery({ images, vehicleName }: VehicleGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-[16/10] bg-muted rounded-sm overflow-hidden">
        <img
          src={images[selectedImage] || "/placeholder.svg"}
          alt={`${vehicleName} - Image ${selectedImage + 1}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-6 left-6">
          <span className="inline-block px-4 py-2 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider">
            Available Now
          </span>
        </div>
      </div>

      {/* Thumbnail Grid */}
      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`relative aspect-[4/3] bg-muted rounded-sm overflow-hidden border-2 transition-all ${
              selectedImage === index ? "border-accent" : "border-transparent hover:border-border"
            }`}
          >
            <img
              src={image || "/placeholder.svg"}
              alt={`Thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
