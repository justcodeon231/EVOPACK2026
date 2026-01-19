'use server'

import { getSupabaseServerClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createFinanceRequest(data: {
  name: string
  email: string
  phone: string
  vehiclePrice: number
  deposit: number
  termMonths: number
  estimatedMonthlyPayment: number
}) {
  try {
    const supabase = await getSupabaseServerClient()

    console.log('[v0] Creating finance request:', data)

    // First, create a lead
    const { data: lead, error: leadError } = await supabase
      .from('leads')
      .insert([
        {
          full_name: data.name,
          email: data.email,
          phone: data.phone,
          additional_info: `Vehicle Price: R${data.vehiclePrice.toLocaleString()}, Deposit: R${data.deposit.toLocaleString()}, Term: ${data.termMonths} months`,
          source: 'finance_page',
          lead_type: 'finance_estimator',
          status: 'new',
        },
      ])
      .select()
      .single()

    if (leadError) {
      console.error('[v0] Error creating lead:', leadError)
      return { success: false, error: leadError.message }
    }

    console.log('[v0] Lead created successfully:', lead.id)

    // Then, create a finance request linked to the lead
    const { data: financeRequest, error: financeError } = await supabase
      .from('finance_requests')
      .insert([
        {
          lead_id: lead.id,
          vehicle_price: data.vehiclePrice,
          deposit: data.deposit,
          term_months: data.termMonths,
          estimated_monthly_payment: data.estimatedMonthlyPayment,
        },
      ])
      .select()
      .single()

    if (financeError) {
      console.error('[v0] Error creating finance request:', financeError)
      return { success: false, error: financeError.message }
    }

    console.log('[v0] Finance request created successfully:', financeRequest.id)

    revalidatePath('/admin/leads')
    revalidatePath('/sales/leads')

    return { success: true, data: { lead, financeRequest } }
  } catch (error) {
    console.error('[v0] Exception creating finance request:', error)
    return { success: false, error: 'Failed to create finance request' }
  }
}
