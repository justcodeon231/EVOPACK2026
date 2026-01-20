'use server'

import { getSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createLead(data: {
  name: string
  email: string
  phone: string
  message: string
  source: string
  vehicle_id?: string
  lead_type?: string
  portfolio_manager_id?: string | null
}) {
  try {
    const supabase = await getSupabaseServerClient()

    // Map source to lead_type
    let lead_type = data.lead_type || 'consultation'
    if (data.source === 'viewing_request') {
      lead_type = 'private_viewing'
    } else if (data.source === 'finance_page') {
      lead_type = 'finance_estimator'
    } else if (data.source === 'lifestyle_page') {
      lead_type = 'lifestyle_interest'
    }

    // Map source to valid database values
    let dbSource = data.source
    if (data.source === 'consultation_request') {
      dbSource = 'hero_cta'
    } else if (data.source === 'viewing_request') {
      dbSource = 'vehicle_page'
    } else if (data.source === 'footer_private_viewing') {
      // footer_private_viewing is already a valid database value
      dbSource = 'footer_private_viewing'
    }

    const { data: lead, error } = await supabase
      .from('leads')
      .insert([
        {
          full_name: data.name,
          email: data.email,
          phone: data.phone,
          additional_info: data.message,
          source: dbSource,
          lead_type: lead_type,
          vehicle_id: data.vehicle_id || null,
          portfolio_manager_id: data.portfolio_manager_id || null,
          status: 'new',
        },
      ])
      .select()
      .single()

    if (error) {
      console.error('[v0] Error creating lead:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/admin/leads')
    revalidatePath('/sales/leads')

    return { success: true, data: lead }
  } catch (error) {
    console.error('[v0] Exception creating lead:', error)
    return { success: false, error: 'Failed to create lead' }
  }
}

export async function updateLeadStatus(leadId: string, status: string) {
  try {
    const supabase = await getSupabaseServerClient()

    const { error } = await supabase
      .from('leads')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', leadId)

    if (error) {
      console.error('[v0] Error updating lead status:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/admin/leads')
    revalidatePath('/sales/leads')

    return { success: true }
  } catch (error) {
    console.error('[v0] Exception updating lead status:', error)
    return { success: false, error: 'Failed to update lead status' }
  }
}

export async function assignLead(leadId: string, salesPersonId: string) {
  try {
    const supabase = await getSupabaseServerClient()

    const { error } = await supabase
      .from('leads')
      .update({ portfolio_manager_id: salesPersonId, updated_at: new Date().toISOString() })
      .eq('id', leadId)

    if (error) {
      console.error('[v0] Error assigning lead:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/admin/leads')
    revalidatePath('/sales/leads')

    return { success: true }
  } catch (error) {
    console.error('[v0] Exception assigning lead:', error)
    return { success: false, error: 'Failed to assign lead' }
  }
}

export async function deleteLead(leadId: string) {
  try {
    const supabase = await getSupabaseServerClient()

    const { error } = await supabase.from('leads').delete().eq('id', leadId)

    if (error) {
      console.error('[v0] Error deleting lead:', error)
      return { success: false, error: error.message }
    }

    revalidatePath('/admin/leads')
    revalidatePath('/sales/leads')

    return { success: true }
  } catch (error) {
    console.error('[v0] Exception deleting lead:', error)
    return { success: false, error: 'Failed to delete lead' }
  }
}
