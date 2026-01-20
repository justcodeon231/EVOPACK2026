import { getSupabaseServerClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { VehicleDetailClient } from './page-client'

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await getSupabaseServerClient()

  console.log('[v0] Fetching vehicle with ID:', id)

  // Validate UUID format
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (!uuidRegex.test(id)) {
    console.log('[v0] Invalid UUID format:', id)
    notFound()
  }

  // Fetch vehicle details from Supabase
  const { data: vehicle, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !vehicle) {
    console.log('[v0] Vehicle not found or error:', error?.message || 'No vehicle found')
    notFound()
  }

  console.log('[v0] Successfully fetched vehicle:', vehicle.brand, vehicle.model)

  return <VehicleDetailClient vehicle={vehicle} />
}
