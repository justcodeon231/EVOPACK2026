import { getSupabaseServerClient } from '@/lib/supabase/server'
import { SalesDashboardClient } from './page-client'
import { mockUsers } from '@/lib/mock-data'

export default async function SalesOverview() {
  const supabase = await getSupabaseServerClient()
  const currentUser = mockUsers[1] // Sales user - in production, get from session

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
    .eq('assigned_to', currentUser.id)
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
