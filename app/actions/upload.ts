'use server'

import { getSupabaseServerClient } from '@/lib/supabase/server'

export async function uploadVehicleImage(formData: FormData) {
  try {
    const supabase = await getSupabaseServerClient()
    const file = formData.get('file') as File

    if (!file) {
      return { success: false, error: 'No file provided' }
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return { success: false, error: 'Invalid file type. Only JPEG, PNG, and WebP are allowed.' }
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      return { success: false, error: 'File size too large. Maximum size is 5MB.' }
    }

    // Generate unique filename
    const fileExt = file.name.split('.').pop()
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
    const filePath = `vehicles/${fileName}`

    console.log('[v0] Uploading vehicle image:', filePath)

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('vehicle-images')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (error) {
      console.error('[v0] Upload error:', error)
      return { success: false, error: error.message }
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('vehicle-images')
      .getPublicUrl(filePath)

    console.log('[v0] Upload successful:', urlData.publicUrl)

    return { 
      success: true, 
      url: urlData.publicUrl,
      path: filePath 
    }
  } catch (error) {
    console.error('[v0] Upload exception:', error)
    return { success: false, error: 'Failed to upload image' }
  }
}

export async function deleteVehicleImage(imagePath: string) {
  try {
    const supabase = await getSupabaseServerClient()

    console.log('[v0] Deleting vehicle image:', imagePath)

    const { error } = await supabase.storage
      .from('vehicle-images')
      .remove([imagePath])

    if (error) {
      console.error('[v0] Delete error:', error)
      return { success: false, error: error.message }
    }

    console.log('[v0] Image deleted successfully')
    return { success: true }
  } catch (error) {
    console.error('[v0] Delete exception:', error)
    return { success: false, error: 'Failed to delete image' }
  }
}
