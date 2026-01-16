// Database schema types
export type UserRole = "admin" | "sales"

export interface User {
  id: string
  full_name: string
  email: string
  role: UserRole
}

export type LeadType = "consultation" | "private_viewing" | "finance_estimator" | "lifestyle_interest"
export type LeadSource = "hero_cta" | "footer_private_viewing" | "vehicle_page" | "finance_page" | "lifestyle_page"
export type LeadStatus = "new" | "in_discussion" | "closed"

export interface Lead {
  id: string
  lead_type: LeadType
  source: LeadSource
  full_name: string
  email: string
  phone: string
  additional_info?: string
  status: LeadStatus
  assigned_sales_id?: string
  vehicle_id?: string
  created_at: string
}

export interface Vehicle {
  id: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  fuel_type: string
  transmission: string
  drive_type: string
  body_style: string
  exterior_color: string
  interior_color: string
  engine: string
  power: string
  seats: number
  doors: number
  condition: string
  service_history: string
  previous_owners: number
  warranty: string
  availability_status: string
}

export interface FinanceRequest {
  id: string
  lead_id: string
  vehicle_price: number
  deposit: number
  term_months: number
  estimated_monthly_payment: number
}
