"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductGrid } from "@/components/product-grid"
import { products } from "@/lib/products"
import { Button } from "@/components/ui/button"

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", "Dresses", "Shirts", "Accessories"]

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Header */}
      <div className="pt-24 pb-12 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">Shop Collection</h1>
          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto">
            Discover contemporary African fashion pieces that celebrate heritage with modern sophistication.
          </p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-background border-b border-border sticky top-16 md:top-20 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                    : "hover:bg-muted"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="flex-1 py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>
          <ProductGrid products={filteredProducts} />
        </div>
      </div>

      <Footer />
    </div>
  )
}
