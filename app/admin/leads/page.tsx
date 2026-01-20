import { getSupabaseServerClient } from '@/lib/supabase/server'
import { AdminLeadsClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function AdminLeadsPage() {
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

  // Fetch leads with vehicle information
  const { data: leads, error: leadsError } = await supabase
    .from('leads')
    .select(`
      *,
      vehicle:vehicles(*)
    `)
    .order('created_at', { ascending: false })

  if (leadsError) {
    console.error('[v0] Error fetching leads:', leadsError)
  }

  console.log('[v0] Fetched leads from database:', leads?.length || 0)

  return <AdminLeadsClient currentUser={currentUser} initialLeads={leads || []} />
}
