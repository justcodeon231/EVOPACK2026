import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FinancingPartners } from "@/components/financing-partners"
import { CurrentSelection } from "@/components/current-selection"
import { CollectionGate } from "@/components/collection-gate"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <FinancingPartners />
        <CurrentSelection />
        <CollectionGate />
      </main>
      <Footer />
    </div>
  )
}
