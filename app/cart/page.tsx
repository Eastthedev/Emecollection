"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartItem } from "@/components/cart-item"
import { useCart } from "@/components/cart-context"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ShoppingBag, ArrowRight } from "lucide-react"

export default function CartPage() {
  const { cart, cartTotal, clearCart } = useCart()

  const shipping = cartTotal > 100 ? 0 : 10
  const tax = cartTotal * 0.08
  const total = cartTotal + shipping + tax

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 pt-24 pb-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center py-16">
              <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
              <h1 className="text-3xl font-bold text-foreground mb-4">Your Cart is Empty</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Looks like you haven't added anything to your cart yet.
              </p>
              <Link href="/shop">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-foreground">
                    Cart Items ({cart.reduce((total, item) => total + item.quantity, 0)})
                  </h2>
                  <Button variant="ghost" onClick={clearCart} className="text-destructive hover:text-destructive/90">
                    Clear Cart
                  </Button>
                </div>

                <div className="divide-y divide-border">
                  {cart.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Continue Shopping */}
              <div className="mt-6">
                <Link href="/shop">
                  <Button variant="outline" className="hover:bg-muted bg-transparent">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-lg p-6 shadow-sm sticky top-24">
                <h2 className="text-xl font-semibold text-foreground mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium text-foreground">₦{(cartTotal * 1200).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium text-foreground">
                      {shipping === 0 ? "FREE" : `₦${(shipping * 1200).toFixed(2)}`}
                    </span>
                  </div>
                  {shipping === 0 && <p className="text-sm text-primary">You've qualified for free shipping!</p>}
                  {shipping > 0 && (
                    <p className="text-sm text-muted-foreground">
                      Add ₦{((100 - cartTotal) * 1200).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="flex justify-between text-base">
                    <span className="text-muted-foreground">Tax (8%)</span>
                    <span className="font-medium text-foreground">₦{(tax * 1200).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold text-foreground">Total</span>
                      <span className="font-bold text-primary">₦{(total * 1200).toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-base font-semibold mb-4">
                  Proceed to Checkout
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <span>✓</span>
                    <span>Secure checkout with SSL encryption</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span>✓</span>
                    <span>30-day return policy</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span>✓</span>
                    <span>Free shipping on orders over ₦120,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
