import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function VehicleNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="container mx-auto px-4 md:px-6 lg:px-12">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="space-y-2">
            <h1 className="font-serif text-5xl md:text-6xl text-foreground">404</h1>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground">
              Vehicle Not Found
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              The vehicle you're looking for doesn't exist or may have been sold. 
              Browse our current collection to find your perfect match.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button asChild className="bg-accent text-primary hover:bg-accent/90">
              <Link href="/showroom">Browse Showroom</Link>
            </Button>
            <Button asChild variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
