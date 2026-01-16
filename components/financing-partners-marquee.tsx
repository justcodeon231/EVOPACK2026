"use client"

interface Partner {
  name: string
  logo: string
}

interface FinancingPartnersMarqueeProps {
  showHeading?: boolean
  heading?: string
  subheading?: string
}

export function FinancingPartnersMarquee({
  showHeading = false,
  heading = "Trusted Financing Partners",
  subheading,
}: FinancingPartnersMarqueeProps) {
  const partners: Partner[] = [
    {
      name: "Standard Bank",
      logo: "/assets/logos/partners/standard-bank.jpg",
    },
    {
      name: "Nedbank",
      logo: "/assets/logos/partners/nedbank.png",
    },
    {
      name: "ABSA",
      logo: "/assets/logos/partners/absa.jpg",
    },
    {
      name: "FNB",
      logo: "/assets/logos/partners/fnb.jpg",
    },
    {
      name: "Capitec",
      logo: "/assets/logos/partners/capitec.png",
    },
  ]

  // Duplicate the array to create seamless loop
  const duplicatedPartners = [...partners, ...partners]

  return (
    <section className="py-12 md:py-16 bg-muted/20">
      <div className="container mx-auto px-6 lg:px-12">
        {showHeading && (
          <div className="text-center mb-12 space-y-2">
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground font-medium">{heading}</h3>
            {subheading && <p className="text-sm text-muted-foreground/80">{subheading}</p>}
          </div>
        )}

        {/* Marquee Container */}
        <div className="relative overflow-hidden">
          {/* Gradient Overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-muted/20 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-muted/20 to-transparent z-10 pointer-events-none" />

          {/* Scrolling Content */}
          <div className="flex items-center gap-12 md:gap-16 animate-marquee hover:[animation-play-state:paused]">
            {duplicatedPartners.map((partner, index) => (
              <div
                key={`${partner.name}-${index}`}
                className="flex-shrink-0 flex items-center justify-center h-16 md:h-20"
              >
                <img
                  src={partner.logo || "/placeholder.svg"}
                  alt={`${partner.name} logo`}
                  className="h-10 md:h-12 w-auto object-contain opacity-85 hover:opacity-100 transition-opacity"
                  style={{ maxWidth: "140px" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 40s linear infinite;
          width: fit-content;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
    </section>
  )
}
