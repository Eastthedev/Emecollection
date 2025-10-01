"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Heart, Share2, Check } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "@/components/cart-context"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || "")
  const [selectedColor, setSelectedColor] = useState<string>(product.colors?.[0] || "")
  const [isAdded, setIsAdded] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
    })
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        })
      } catch (err) {
        console.log("Error sharing:", err)
      }
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Image Gallery */}
      <div className="space-y-4">
        <div className="aspect-[3/4] rounded-lg overflow-hidden bg-muted">
          <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
        </div>
        {/* Thumbnail Gallery - Placeholder for future enhancement */}
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="aspect-square rounded-lg overflow-hidden bg-muted opacity-50 cursor-pointer hover:opacity-100 transition-opacity"
            >
              <img
                src={product.image || "/placeholder.svg"}
                alt={`${product.name} view ${i}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{product.name}</h1>
          <p className="text-3xl font-bold text-primary">₦{(product.price * 1200).toFixed(2)}</p>
        </div>

        <div className="border-t border-border pt-6">
          <p className="text-base text-foreground leading-relaxed">{product.description}</p>
        </div>

        {/* Color Selection */}
        {product.colors && product.colors.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Color: <span className="font-normal text-muted-foreground">{selectedColor}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 rounded-md border-2 transition-all ${
                    selectedColor === color
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Size Selection */}
        {product.sizes && product.sizes.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-foreground mb-3">
              Size: <span className="font-normal text-muted-foreground">{selectedSize}</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-md border-2 transition-all min-w-[60px] ${
                    selectedSize === size
                      ? "border-primary bg-primary/10 text-primary font-semibold"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <Button
            onClick={handleAddToCart}
            disabled={isAdded}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-semibold"
          >
            {isAdded ? (
              <>
                <Check className="h-5 w-5 mr-2" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag className="h-5 w-5 mr-2" />
                Add to Cart
              </>
            )}
          </Button>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setIsFavorite(!isFavorite)} className="flex-1 py-6">
              <Heart className={`h-5 w-5 mr-2 ${isFavorite ? "fill-primary text-primary" : ""}`} />
              {isFavorite ? "Saved" : "Save"}
            </Button>
            <Button variant="outline" onClick={handleShare} className="flex-1 py-6 bg-transparent">
              <Share2 className="h-5 w-5 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Product Details */}
        <div className="border-t border-border pt-6 space-y-4">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Product Details</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Authentic African-inspired design</li>
              <li>• Premium quality materials</li>
              <li>• Ethically sourced and produced</li>
              <li>• Care: Hand wash or gentle machine wash</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">Shipping & Returns</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Free shipping on orders over ₦120,000</li>
              <li>• 30-day return policy</li>
              <li>• Ships within 2-3 business days</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
