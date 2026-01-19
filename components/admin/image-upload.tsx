'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Upload, X, ImageIcon } from 'lucide-react'
import { uploadVehicleImage } from '@/app/actions/upload'

interface ImageUploadProps {
  currentImage?: string
  onImageChange: (url: string) => void
}

export function ImageUpload({ currentImage, onImageChange }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [preview, setPreview] = useState(currentImage || '')
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError('')
    setIsUploading(true)

    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(file)

    // Upload file
    const formData = new FormData()
    formData.append('file', file)

    console.log('[v0] Starting image upload...')
    const result = await uploadVehicleImage(formData)
    console.log('[v0] Upload result:', result)

    if (result.success && result.url) {
      onImageChange(result.url)
      setError('')
    } else {
      setError(result.error || 'Failed to upload image')
      setPreview(currentImage || '')
    }

    setIsUploading(false)
  }

  const handleRemove = () => {
    setPreview('')
    onImageChange('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-2">
      <div className="relative border-2 border-dashed border-border rounded-sm overflow-hidden bg-muted/20">
        {preview ? (
          <div className="relative aspect-video w-full">
            <img
              src={preview || "/placeholder.svg"}
              alt="Vehicle preview"
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="absolute top-2 right-2 p-1.5 bg-background/90 hover:bg-background rounded-full border border-border shadow-sm transition-colors"
              disabled={isUploading}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="aspect-video w-full flex flex-col items-center justify-center gap-2 p-6">
            <ImageIcon className="h-12 w-12 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground text-center">
              No image selected
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileSelect}
        className="hidden"
        disabled={isUploading}
      />

      <Button
        type="button"
        variant="outline"
        onClick={() => fileInputRef.current?.click()}
        disabled={isUploading}
        className="w-full"
      >
        <Upload className="h-4 w-4 mr-2" />
        {isUploading ? 'Uploading...' : preview ? 'Change Image' : 'Upload Image'}
      </Button>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <p className="text-xs text-muted-foreground">
        Supported formats: JPEG, PNG, WebP. Max size: 5MB
      </p>
    </div>
  )
}
