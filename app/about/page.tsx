import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "About | EvoPack Mobility Group",
  description: "Establishing trust through philosophy and people, not hype",
}

export default function AboutPage() {
  const curators = [
    {
      name: "Michael Dubois",
      title: "Founder & Lead Curator",
      role: "Architectural acquisitions & portfolio strategy",
      image: "/assets/about/team/michael-dubois.jpg",
    },
    {
      name: "Sarah van der Berg",
      title: "Senior Curator",
      role: "Heritage marques & provenance verification",
      image: "/assets/about/team/sarah-van-der-berg.jpg",
    },
    {
      name: "James Nkosi",
      title: "Acquisition Specialist",
      role: "Market intelligence & sourcing",
      image: "/assets/about/team/james-nkosi.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="font-serif text-5xl md:text-7xl text-foreground text-balance">
              Discretion, access, and curation
            </h1>
            <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
              EvoPack Mobility Group exists at the intersection of automotive excellence and relationship-driven service
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="font-serif text-4xl text-foreground">Philosophy</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                In an industry defined by volume and urgency, we have chosen a different path. Every vehicle that bears
                our name has been meticulously evaluated, not merely for its specifications, but for its character,
                provenance, and the story it represents.
              </p>
              <p>
                We do not believe in aggressive sales tactics or manufactured scarcity. Instead, we focus on
                understanding your requirements, your aspirations, and the role automotive excellence plays in your
                life.
              </p>
              <p>
                This is not a transaction. It is a relationship built on trust, expertise, and a shared appreciation for
                automotive artistry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto space-y-12">
            <h2 className="font-serif text-4xl text-foreground">What We Do</h2>
            <div className="space-y-8">
              <div className="space-y-3">
                <h3 className="text-xl font-medium text-foreground">Private Automotive Acquisition</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Access to vehicles that rarely reach the public market, sourced through our extensive network of
                  collectors, dealers, and private sellers across South Africa and internationally.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-medium text-foreground">Bespoke Financing</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Financial architecture tailored to your portfolio requirements, leveraging relationships with South
                  Africa's leading financial institutions to structure optimal terms.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-xl font-medium text-foreground">Relationship-Driven Service</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A concierge approach where every interaction is personalized, every detail considered, and every
                  commitment honored. We are not a dealership—we are your trusted advisors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Curators */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto space-y-12">
            <h2 className="font-serif text-4xl text-foreground">The Curators</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {curators.map((curator, index) => (
                <div
                  key={curator.name}
                  className="space-y-4 opacity-0 animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-muted rounded-sm">
                    <img
                      src={curator.image || "/placeholder.svg"}
                      alt={curator.name}
                      className="w-full h-full object-cover transition-all duration-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl text-foreground">{curator.name}</h3>
                    <p className="text-sm font-medium text-accent">{curator.title}</p>
                    <p className="text-sm text-muted-foreground">{curator.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
