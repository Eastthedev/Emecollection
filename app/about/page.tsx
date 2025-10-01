import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Our Story</h1>
            <p className="text-xl text-muted-foreground">
              Celebrating African heritage through contemporary fashion that honors tradition while embracing the
              future.
            </p>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Contemporary African Fashion, Redefined
              </h2>
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                <p>
                  Emecollections was born from a passion to celebrate African culture through modern, sophisticated
                  fashion. We believe that traditional African textiles and patterns deserve a place in contemporary
                  wardrobes around the world.
                </p>
                <p>
                  Each piece in our collection tells a story—of heritage, craftsmanship, and the vibrant spirit of
                  Africa. We work directly with artisans and designers across the continent to create clothing that
                  honors tradition while embracing contemporary design principles.
                </p>
                <p>
                  Our mission is to bridge the gap between cultural authenticity and modern fashion, creating pieces
                  that are not only beautiful but also meaningful. Every garment is a celebration of African creativity
                  and a testament to the skill of our craftspeople.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src="/african-artisan-working-on-traditional-textiles.jpg"
                  alt="African artisan at work"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Emecollections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Cultural Authenticity</h3>
              <p className="text-muted-foreground">
                We honor traditional African designs and techniques, ensuring every piece reflects genuine cultural
                heritage.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Quality Craftsmanship</h3>
              <p className="text-muted-foreground">
                Each garment is crafted with care by skilled artisans using premium materials and time-honored
                techniques.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">Ethical Production</h3>
              <p className="text-muted-foreground">
                We partner directly with artisans, ensuring fair wages and sustainable practices throughout our supply
                chain.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team/Community Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="aspect-square rounded-lg overflow-hidden">
                <img
                  src="/african-fashion-designers-collaborating.jpg"
                  alt="Our design team"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-lg overflow-hidden">
                <img
                  src="/african-textile-workshop-community.jpg"
                  alt="Our artisan community"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Join Our Community</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Be part of a movement that celebrates African culture through contemporary fashion. Discover pieces that
                tell your story.
              </p>
              <Link href="/shop">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Explore Collection
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
