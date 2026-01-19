import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Terms of Service | EvoPack Mobility Group",
  description: "Terms and Conditions of Service",
}

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-4">
              <h1 className="font-serif text-5xl text-foreground">Terms of Service</h1>
              <p className="text-sm text-muted-foreground">Last updated: January 14, 2026</p>
            </div>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Agreement to Terms</h2>
                <p>
                  By accessing or using EvoPack Mobility Group's services, you agree to be bound by these Terms of
                  Service. If you disagree with any part of these terms, you may not access our services.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Services Description</h2>
                <p>
                  EvoPack Mobility Group provides automotive acquisition, consulting, and financing services. All
                  vehicle listings are subject to availability and may be sold without prior notice. Specifications and
                  pricing are subject to change.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Vehicle Information</h2>
                <p>
                  While we strive to provide accurate information about all vehicles, we cannot guarantee the absolute
                  accuracy of descriptions, specifications, or pricing. We recommend conducting independent inspections
                  and verification before purchase.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Financing Services</h2>
                <p>
                  Financing options are subject to credit approval and third-party lender terms. EvoPack Mobility Group
                  acts as a facilitator and is not a financial institution. Final terms are determined by the lending
                  institution.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Limitation of Liability</h2>
                <p>
                  EvoPack Mobility Group shall not be liable for any indirect, incidental, special, consequential, or
                  punitive damages resulting from your use of our services or inability to use our services.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Governing Law</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of South Africa, without
                  regard to its conflict of law provisions.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Contact Information</h2>
                <p>For questions regarding these Terms of Service, please contact us at:</p>
                <p>
                  Email: legal@evopack.co.za
                  <br />
                  Phone: +27 (0) 11 234 5678
                  <br />
                  Address: Sandton, Johannesburg, South Africa
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
