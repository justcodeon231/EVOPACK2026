import { getSupabaseServerClient } from '@/lib/supabase/server'
import { AdminLeadsClient } from './page-client'

export default async function AdminLeadsPage() {
  const supabase = await getSupabaseServerClient()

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

  return <AdminLeadsClient initialLeads={leads || []} />
}
