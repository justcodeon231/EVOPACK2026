import { getSupabaseServerClient } from '@/lib/supabase/server'
import { AdminVehiclesClient } from './page-client'

export default async function AdminVehiclesPage() {
  const supabase = await getSupabaseServerClient()

  console.log('[v0] Fetching vehicles for admin panel')

  const { data: vehicles, error } = await supabase
    .from('vehicles')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[v0] Error fetching vehicles:', error)
    return <div>Error loading vehicles</div>
  }

  console.log('[v0] Successfully fetched', vehicles?.length || 0, 'vehicles')

  return <AdminVehiclesClient initialVehicles={vehicles || []} />
}
