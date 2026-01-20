import { getSupabaseServerClient } from '@/lib/supabase/server'
import { SalesLeadsClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function SalesLeadsPage() {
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

  console.log('[v0] Fetching leads for sales user:', currentUser.id)

  // Fetch leads assigned to this sales person with vehicle info
  const { data: assignedLeads } = await supabase
    .from('leads')
    .select(`
      *,
      vehicle:vehicles(id, brand, model, year, price)
    `)
    .eq('portfolio_manager_id', currentUser.id)
    .order('created_at', { ascending: false })

  console.log('[v0] Found', assignedLeads?.length || 0, 'assigned leads')

  return <SalesLeadsClient currentUser={currentUser} initialLeads={assignedLeads || []} />
}
