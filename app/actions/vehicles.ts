'use server'

import { getSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { Vehicle } from '@/lib/types'

export async function createVehicle(data: Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>) {
  try {
    const supabase = await getSupabaseServerClient()

    const { data: vehicle, error } = await supabase
      .from('vehicles')
      .insert([data])
      .select()
      .single()

    if (error) {
      console.error('[v0] Error creating vehicle:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/showroom')
    revalidatePath('/admin/vehicles')

    return { success: true, data: vehicle }
  } catch (error) {
    console.error('[v0] Exception creating vehicle:', error)
    return { success: false, error: 'Failed to create vehicle' }
  }
}

export async function updateVehicle(
  vehicleId: string,
  data: Partial<Omit<Vehicle, 'id' | 'created_at' | 'updated_at'>>
) {
  try {
    const supabase = await getSupabaseServerClient()

    const { data: vehicle, error } = await supabase
      .from('vehicles')
      .update({ ...data, updated_at: new Date().toISOString() })
      .eq('id', vehicleId)
      .select()
      .single()

    if (error) {
      console.error('[v0] Error updating vehicle:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/showroom')
    revalidatePath('/admin/vehicles')
    revalidatePath(`/vehicle/${vehicleId}`)

    return { success: true, data: vehicle }
  } catch (error) {
    console.error('[v0] Exception updating vehicle:', error)
    return { success: false, error: 'Failed to update vehicle' }
  }
}

export async function deleteVehicle(vehicleId: string) {
  try {
    const supabase = await getSupabaseServerClient()

    const { error } = await supabase.from('vehicles').delete().eq('id', vehicleId)

    if (error) {
      console.error('[v0] Error deleting vehicle:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/showroom')
    revalidatePath('/admin/vehicles')

    return { success: true }
  } catch (error) {
    console.error('[v0] Exception deleting vehicle:', error)
    return { success: false, error: 'Failed to delete vehicle' }
  }
}
