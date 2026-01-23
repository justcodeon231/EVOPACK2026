import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FinancingPartners } from "@/components/financing-partners"
import { CurrentSelection } from "@/components/current-selection"
import { CollectionGate } from "@/components/collection-gate"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export const revalidate = 0 // Disable cache

export default async function HomePage() {
  const supabase = await getSupabaseServerClient()

  // Fetch featured vehicles (latest 3)
  const { data: vehicles } = await supabase
    .from('vehicles')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(3)

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-16">
        <HeroSection />
        <CurrentSelection vehicles={vehicles || []} />
        <CollectionGate />
        <FinancingPartners />
      </main>
      <Footer />
    </div>
  )
}
