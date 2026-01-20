'use server'

import { getSupabaseServerClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function signOut() {
  const supabase = await getSupabaseServerClient()
  await supabase.auth.signOut()
  redirect('/auth/login')
}

export async function getCurrentUser() {
  const supabase = await getSupabaseServerClient()
  
  const { data: { user }, error } = await supabase.auth.getUser()
  
  if (error || !user) {
    return { success: false, user: null, profile: null }
  }

  // Get user profile from users table
  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('email', user.email)
    .single()

  return { success: true, user, profile }
}
