import { getSupabaseServerClient } from '@/lib/supabase/server'
import { AdminVehiclesClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function AdminVehiclesPage() {
  const supabase = await getSupabaseServerClient()

  // Get authenticated user
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Get user profile
  const { data: currentUser } = await supabase
    .from('users')
    .select('*')
    .eq('auth_user_id', user.id)
    .single()

  if (!currentUser || currentUser.role !== 'admin') {
    redirect('/sales')
  }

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

  return <AdminVehiclesClient currentUser={currentUser} initialVehicles={vehicles || []} />
}
