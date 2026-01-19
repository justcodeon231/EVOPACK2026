'use server'

import { getSupabaseServerClient } from '@/lib/supabase/server'

export async function getSalespeople() {
  try {
    const supabase = await getSupabaseServerClient()

    const { data: users, error } = await supabase
      .from('users')
      .select('id, full_name, email, role')
      .eq('role', 'sales')
      .order('full_name', { ascending: true })

    if (error) {
      console.error('[v0] Error fetching salespeople:', error)
      return { success: false, error: error.message, data: [] }
    }

    console.log('[v0] Fetched salespeople:', users?.length || 0)

    return { success: true, data: users || [] }
  } catch (error) {
    console.error('[v0] Exception fetching salespeople:', error)
    return { success: false, error: 'Failed to fetch salespeople', data: [] }
  }
}
