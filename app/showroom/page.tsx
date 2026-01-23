import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ScrollToTopButton } from '@/components/scroll-to-top-button'
import { FinancingPartnersMarquee } from '@/components/financing-partners-marquee'
import { WhatsAppFloat } from '@/components/whatsapp-float'
import { getSupabaseServerClient } from '@/lib/supabase/server'
import { ShowroomClient } from './page-client'

export const revalidate = 0 // Disable cache for this page

export default async function ShowroomPage() {
  const supabase = await getSupabaseServerClient()

  // Fetch all vehicles from Supabase
  const { data: vehicles, error } = await supabase
    .from('vehicles')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[v0] Error fetching vehicles:', error)
  }

  console.log('[v0] Fetched vehicles from database:', vehicles?.length || 0, 'vehicles')
  
  // Get unique brands from vehicles for filtering
  const brands = Array.from(new Set(vehicles?.map(v => v.brand) || []))

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="relative bg-primary text-primary-foreground py-16 md:py-20 pt-32 md:pt-36">
        <div className="container mx-auto px-4 md:px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-accent font-medium">
              Complete Archive
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl mt-3 md:mt-4 mb-4 md:mb-6">
              Discover Excellence
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/80 leading-relaxed">
              Each vehicle in our collection has been carefully selected for its exceptional
              quality, provenance, and distinctive character.
            </p>
          </div>
        </div>
      </section>

      <ShowroomClient vehicles={vehicles || []} availableBrands={brands} />

      <FinancingPartnersMarquee
        showHeading={true}
        heading="Bespoke Finance Available Through"
        subheading="Tailored solutions from 2.5% APR"
      />

      <ScrollToTopButton />

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
