"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FinancingPartnersMarquee } from "@/components/financing-partners-marquee"

export default function FinancingPage() {
  const [estimatorValues, setEstimatorValues] = useState({
    vehiclePrice: "",
    deposit: "",
    term: "60",
  })
  const [showFullBreakdown, setShowFullBreakdown] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const calculateMonthlyPayment = () => {
    const price = Number.parseFloat(estimatorValues.vehiclePrice) || 0
    const deposit = Number.parseFloat(estimatorValues.deposit) || 0
    const term = Number.parseInt(estimatorValues.term) || 60
    const loanAmount = price - deposit
    const interestRate = 0.025 / 12
    const monthlyPayment =
      (loanAmount * interestRate * Math.pow(1 + interestRate, term)) / (Math.pow(1 + interestRate, term) - 1)
    return isNaN(monthlyPayment) ? 0 : monthlyPayment
  }

  const handleRequestBreakdown = () => {
    console.log("[v0] Request breakdown form submitted:", formData)
    setShowFullBreakdown(true)
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="text-xs uppercase tracking-widest text-accent font-medium">Financial Architecture</span>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">
              Bespoke financing solutions
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              We structure financial arrangements as meticulously as we curate our collection, tailoring terms to your
              specific portfolio requirements
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Acquisition is not simply a matter of capital—it is a question of strategic financial architecture.
              Whether you seek to preserve liquidity, leverage existing assets, or structure a portfolio acquisition, we
              work with you to design the optimal financial framework.
            </p>
            <p>
              Our relationships with South Africa's premier financial institutions enable us to access preferential
              rates and bespoke terms unavailable through conventional channels.
            </p>
            <p>
              This is not a standardized product. Every financing arrangement is tailored, discreet, and structured with
              your specific requirements in mind.
            </p>
          </div>
        </div>
      </section>

      <FinancingPartnersMarquee
        showHeading={true}
        heading="Bespoke Financing Partners"
        subheading="We leverage our status with South Africa's leading financial institutions"
      />

      {/* Finance Estimator */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <h2 className="font-serif text-4xl text-foreground">Finance Estimator</h2>
              <p className="text-muted-foreground">Structure a preliminary estimate</p>
            </div>

            <div className="bg-card border border-border rounded-sm p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="vehicle-price">Vehicle Price</Label>
                <Input
                  id="vehicle-price"
                  type="number"
                  placeholder="R 2,000,000"
                  value={estimatorValues.vehiclePrice}
                  onChange={(e) => setEstimatorValues({ ...estimatorValues, vehiclePrice: e.target.value })}
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="deposit">Deposit</Label>
                <Input
                  id="deposit"
                  type="number"
                  placeholder="R 400,000"
                  value={estimatorValues.deposit}
                  onChange={(e) => setEstimatorValues({ ...estimatorValues, deposit: e.target.value })}
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="term">Term (months)</Label>
                <select
                  id="term"
                  value={estimatorValues.term}
                  onChange={(e) => setEstimatorValues({ ...estimatorValues, term: e.target.value })}
                  className="w-full px-4 py-3 text-lg bg-background border border-border rounded-sm text-foreground focus:outline-none focus:border-accent"
                >
                  <option value="12">12 months</option>
                  <option value="24">24 months</option>
                  <option value="36">36 months</option>
                  <option value="48">48 months</option>
                  <option value="60">60 months</option>
                  <option value="72">72 months</option>
                </select>
              </div>

              <div className="pt-6 border-t border-border">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-muted-foreground">Estimated Monthly Payment</span>
                  <div className="relative">
                    {!showFullBreakdown && estimatorValues.vehiclePrice && (
                      <div className="absolute inset-0 backdrop-blur-sm bg-background/60 flex items-center justify-center">
                        <span className="text-xs text-accent uppercase tracking-wider">Request Full Breakdown</span>
                      </div>
                    )}
                    <div className="font-serif text-4xl text-foreground">
                      R {calculateMonthlyPayment().toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Based on 2.5% APR indicative rate</p>
              </div>
            </div>

            {/* Reveal Form */}
            {!showFullBreakdown && estimatorValues.vehiclePrice && (
              <div className="bg-card border border-border rounded-sm p-8 space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="font-serif text-2xl text-foreground">Request Full Breakdown</h3>
                  <p className="text-sm text-muted-foreground">
                    Complete this form to receive detailed financing terms
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+27 XX XXX XXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <Button
                    onClick={handleRequestBreakdown}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    disabled={!formData.name || !formData.email || !formData.phone}
                  >
                    Request Full Breakdown
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
