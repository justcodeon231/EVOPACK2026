import { getSupabaseServerClient } from '@/lib/supabase/server'
import { AdminUsersClient } from './page-client'
import { redirect } from 'next/navigation'

export default async function AdminUsersPage() {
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

  // Fetch all users
  const { data: users } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false })

  return <AdminUsersClient currentUser={currentUser} users={users || []} />
}
