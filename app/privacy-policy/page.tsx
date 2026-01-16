import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Privacy Policy | EvoPack Mobility Group",
  description: "Privacy Policy and Data Protection",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="pt-32 pb-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-4">
              <h1 className="font-serif text-5xl text-foreground">Privacy Policy</h1>
              <p className="text-sm text-muted-foreground">Last updated: January 14, 2026</p>
            </div>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Introduction</h2>
                <p>
                  EvoPack Mobility Group ("we," "us," or "our") respects your privacy and is committed to protecting
                  your personal data. This privacy policy explains how we collect, use, and safeguard your information
                  when you interact with our services.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Information We Collect</h2>
                <p>We collect information that you provide directly to us, including:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact information (name, email address, phone number)</li>
                  <li>Vehicle preferences and requirements</li>
                  <li>Financial information for financing inquiries</li>
                  <li>Communication preferences</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Respond to your inquiries and requests</li>
                  <li>Arrange private viewings and consultations</li>
                  <li>Process financing applications</li>
                  <li>Provide personalized vehicle recommendations</li>
                  <li>Improve our services and customer experience</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Data Protection</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal data against
                  unauthorized access, alteration, disclosure, or destruction. Your information is stored securely and
                  accessed only by authorized personnel.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Your Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your data</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Lodge a complaint with relevant authorities</li>
                </ul>
              </section>

              <section className="space-y-4">
                <h2 className="text-2xl font-serif text-foreground">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us
                  at:
                </p>
                <p>
                  Email: privacy@evopack.co.za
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
