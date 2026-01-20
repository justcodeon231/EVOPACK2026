import { getSupabaseServerClient } from '@/lib/supabase/server'
import { TeamManagementClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function TeamManagementPage() {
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

  // Fetch all users (sales team)
  const { data: allUsers } = await supabase
    .from('users')
    .select('*')
    .eq('role', 'sales')
    .order('full_name', { ascending: true })

  // For each salesperson, fetch their lead metrics
  const usersWithMetrics = await Promise.all(
    (allUsers || []).map(async (salesperson) => {
      const { data: leads } = await supabase
        .from('leads')
        .select(`
          id,
          status,
          vehicle:vehicles(price)
        `)
        .eq('assigned_sales_id', salesperson.id)

      const activeLeads = leads?.filter(l => l.status !== 'closed').length || 0
      const closedDeals = leads?.filter(l => l.status === 'closed').length || 0
      const pipelineValue = leads?.reduce((sum, lead) => sum + (lead.vehicle?.price || 0), 0) || 0
      const totalRevenue = leads?.filter(l => l.status === 'closed')
        .reduce((sum, lead) => sum + (lead.vehicle?.price || 0), 0) || 0

      return {
        ...salesperson,
        metrics: {
          activeLeads,
          closedDeals,
          pipelineValue,
          totalRevenue,
        },
      }
    })
  )

  return (
    <TeamManagementClient 
      currentUser={currentUser} 
      salesTeam={usersWithMetrics}
    />
  )
}
