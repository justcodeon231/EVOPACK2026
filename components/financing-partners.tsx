import { FinancingPartnersMarquee } from "./financing-partners-marquee"

export function FinancingPartners() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
          <div className="text-center space-y-3 md:space-y-4">
            <span className="text-xs uppercase tracking-widest text-accent font-medium">Financial Architecture</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground text-balance px-4">
              Bespoke Financing Partners
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed px-4">
              We leverage our status with South Africa's leading financial institutions to structure deals that suit
              your specific portfolio requirements.
            </p>
          </div>

          <div className="pt-4 md:pt-8">
            <FinancingPartnersMarquee />
          </div>

          {/* Additional Info */}
          <div className="text-center pt-4 md:pt-8 px-4">
            <p className="text-sm text-muted-foreground">
              Tailored financing solutions from <span className="text-foreground font-medium">2.5% APR</span> with
              flexible terms up to 72 months
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
