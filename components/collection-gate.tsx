import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CollectionGate() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground text-balance">
            Enter the complete collection
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Beyond this selection lies our full archive of meticulously curated vehicles, each representing a unique
            opportunity for discerning collectors and enthusiasts.
          </p>
          <div className="pt-4">
            <Button
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-base"
            >
              <Link href="/showroom">Explore Collection</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
