import { getSupabaseServerClient } from '@/lib/supabase/server'
import { SalesDashboardClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function SalesOverview() {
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

  if (!currentUser) {
    redirect('/auth/login')
  }

  // Fetch leads assigned to this sales person with vehicle info
  const { data: assignedLeads } = await supabase
    .from('leads')
    .select(`
      id,
      full_name,
      email,
      phone,
      status,
      created_at,
      vehicle:vehicles(brand, model, year, price)
    `)
    .eq('portfolio_manager_id', currentUser.id)
    .order('created_at', { ascending: false })

  // Calculate stats
  const assignedCount = assignedLeads?.length || 0
  const closedCount = assignedLeads?.filter((l) => l.status === 'closed').length || 0
  
  const pipelineValue = assignedLeads?.reduce((sum, lead) => {
    return sum + (lead.vehicle?.price || 0)
  }, 0) || 0

  const closedValue = assignedLeads
    ?.filter((l) => l.status === 'closed')
    .reduce((sum, lead) => {
      return sum + (lead.vehicle?.price || 0)
    }, 0) || 0

  return (
    <SalesDashboardClient
      currentUser={currentUser}
      assignedLeads={assignedLeads || []}
      stats={{
        assignedCount,
        closedCount,
        pipelineValue,
        closedValue,
      }}
    />
  )
}
