"use client";

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Calendar, Scissors, Sparkles, Users } from "lucide-react"

export default function HomePage() {
  interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    date: string;
    message: string;
  }

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "Custom Suit",
    date: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      <section className="py-24 md:py-32 bg-background relative overflow-hidden">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-card to-transparent opacity-50" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="text-sm tracking-[0.2em] uppercase text-primary font-medium mb-4 block">Our Craft</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                Where Heritage Meets Modern Elegance
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Every piece in our collection is a testament to the rich tapestry of African culture, reimagined through
                contemporary design principles. Our artisans blend traditional techniques with modern aesthetics to
                create clothing that tells your unique story.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                From hand-selected fabrics to meticulous tailoring, we ensure each garment embodies the perfect balance
                of cultural authenticity and sophisticated style.
              </p>
              <Link href="/about">
                <Button variant="outline" size="lg" className="group bg-transparent">
                  Discover Our Story
                  <Sparkles className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="order-1 lg:order-2 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-lg overflow-hidden">
                  <img
                    src="/african-print-dress-contemporary-fashion.jpg"
                    alt="Artisan craftsmanship"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src="/african-print-dress-contemporary-fashion.jpg"
                    alt="Contemporary dress"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src="/african-print-shirt-contemporary-menswear.jpg"
                    alt="Contemporary menswear"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[3/4] rounded-lg overflow-hidden">
                  <img
                    src="/products/ankara-maxi-dress.jpg"
                    alt="Ankara dress"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm tracking-[0.2em] uppercase text-primary font-medium mb-4 block">Collections</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Curated for You</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully crafted collections that celebrate African heritage with contemporary flair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
            {/* Large featured item */}
            <div className="md:row-span-2 group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer">
              <img
                src="/products/kente-wrap-dress.jpg"
                alt="Signature Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <span className="text-sm tracking-wider uppercase mb-2 block text-yellow-300">Signature</span>
                <h3 className="text-3xl md:text-4xl font-bold mb-3">Kente Collection</h3>
                <p className="text-base mb-6 text-white/90 leading-relaxed">
                  Timeless elegance woven with traditional Kente patterns
                </p>
                <Link href="/shop">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Explore Collection</Button>
                </Link>
              </div>
            </div>

            {/* Smaller items */}
            <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
              <img
                src="/products/ankara-maxi-dress.jpg"
                alt="Ankara Styles"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Ankara Styles</h3>
                <p className="text-sm mb-4 text-white/90">Bold prints, modern cuts</p>
                <Link href="/shop">
                  <Button
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20"
                  >
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer">
              <img
                src="/products/dashiki-tunic.jpg"
                alt="Dashiki Collection"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Dashiki Elegance</h3>
                <p className="text-sm mb-4 text-white/90">Contemporary comfort</p>
                <Link href="/shop">
                  <Button
                    variant="outline"
                    className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20"
                  >
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/shop">
              <Button size="lg" variant="outline" className="text-base px-8 bg-transparent">
                View All Collections
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="book-tailor" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-sm tracking-[0.2em] uppercase text-primary font-medium mb-4 block">
                Bespoke Services
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
                Your Vision, Our Expertise
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Experience the luxury of custom-tailored clothing designed exclusively for you. Our master tailors bring
                decades of expertise to create garments that fit perfectly and reflect your personal style.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Scissors className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Expert Tailoring</h3>
                    <p className="text-muted-foreground">Precision craftsmanship for the perfect fit</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Custom Designs</h3>
                    <p className="text-muted-foreground">Bring your unique vision to life</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Personal Consultation</h3>
                    <p className="text-muted-foreground">One-on-one guidance from our experts</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking form */}
            <div className="bg-card rounded-2xl p-8 md:p-10 shadow-xl border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Book Your Appointment</h3>
                  <p className="text-sm text-muted-foreground">Let's create something extraordinary</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                      First Name
                    </label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      className="bg-background"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                      Last Name
                    </label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      className="bg-background"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-background"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="bg-background"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service Type
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-2 rounded-md border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option>Custom Suit</option>
                    <option>Custom Dress</option>
                    <option>Alterations</option>
                    <option>Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">
                    Preferred Date
                  </label>
                  <Input
                    id="date"
                    type="date"
                    className="bg-background"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Additional Details
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your vision..."
                    rows={4}
                    className="bg-background"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Book Appointment
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-gradient-to-br from-primary/5 via-card to-secondary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm tracking-[0.2em] uppercase text-primary font-medium mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Stories from Our Community</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Amara Johnson",
                role: "Fashion Enthusiast",
                text: "The attention to detail and cultural authenticity in every piece is remarkable. I've never felt more confident in my clothing.",
              },
              {
                name: "Kwame Osei",
                role: "Business Professional",
                text: "The custom tailoring service exceeded my expectations. My suit fits perfectly and the craftsmanship is outstanding.",
              },
              {
                name: "Zara Williams",
                role: "Designer",
                text: "Emecollections beautifully bridges tradition and modernity. Each piece tells a story and celebrates our heritage.",
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-background rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-primary" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-gradient-to-br from-primary via-primary to-secondary relative overflow-hidden">
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance leading-tight">
              Begin Your Fashion Journey Today
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Discover clothing that celebrates your heritage and defines your style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop">
                <Button size="lg" className="text-base px-10 py-7 bg-white text-primary hover:bg-white/90 shadow-2xl">
                  Shop Collection
                </Button>
              </Link>
              <Link href="#book-tailor">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-10 py-7 bg-transparent border-2 border-white text-white hover:bg-white/10"
                >
                  Book Consultation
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
