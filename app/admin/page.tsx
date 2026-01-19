import { getSupabaseServerClient } from '@/lib/supabase/server'
import { AdminDashboardClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function AdminOverview() {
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

  // Fetch recent 5 leads with vehicle info
  const { data: leads } = await supabase
    .from('leads')
    .select(`
      id,
      full_name,
      email,
      phone,
      status,
      source,
      created_at,
      vehicle:vehicles(brand, model, price)
    `)
    .order('created_at', { ascending: false })
    .limit(5)

  // Fetch all leads for stats
  const { data: allLeads } = await supabase
    .from('leads')
    .select(`
      id,
      status,
      vehicle_id,
      vehicle:vehicles(price)
    `)

  // Fetch vehicles count
  const { count: vehiclesCount } = await supabase
    .from('vehicles')
    .select('*', { count: 'exact', head: true })
    .eq('availability_status', 'Available')

  const totalLeads = allLeads?.length || 0
  const newLeads = allLeads?.filter((l) => l.status === 'new').length || 0
  const inDiscussionLeads = allLeads?.filter((l) => l.status === 'in_discussion').length || 0
  const closedLeads = allLeads?.filter((l) => l.status === 'closed').length || 0

  const totalLeadsValue = allLeads?.reduce((sum, lead) => {
    return sum + (lead.vehicle?.price || 0)
  }, 0) || 0

  const closedLeadsValue = allLeads
    ?.filter((l) => l.status === 'closed')
    .reduce((sum, lead) => {
      return sum + (lead.vehicle?.price || 0)
    }, 0) || 0

  return (
    <AdminDashboardClient
      currentUser={currentUser}
      recentLeads={leads || []}
      stats={{
        totalLeads,
        newLeads,
        inDiscussionLeads,
        closedLeads,
        activeVehicles: vehiclesCount || 0,
        totalLeadsValue,
        closedLeadsValue,
      }}
    />
  )
}
