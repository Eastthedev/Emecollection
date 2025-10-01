"use client"

import { Minus, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CartItem as CartItemType } from "@/components/cart-context"
import { useCart } from "@/components/cart-context"
import Link from "next/link"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="flex gap-4 py-6 border-b border-border">
      {/* Product Image */}
      <Link href={`/product/${item.id}`} className="flex-shrink-0">
        <div className="w-24 h-32 rounded-lg overflow-hidden bg-muted">
          <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <Link href={`/product/${item.id}`}>
              <h3 className="font-semibold text-foreground hover:text-primary transition-colors">{item.name}</h3>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeFromCart(item.id)}
              className="hover:bg-destructive/10 hover:text-destructive -mr-2"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          {item.size && <p className="text-sm text-muted-foreground">Size: {item.size}</p>}
          <p className="text-base font-semibold text-primary mt-2">₦{(item.price * 1200).toFixed(2)}</p>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-border rounded-md">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="h-8 w-8 rounded-none hover:bg-muted"
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="px-4 text-sm font-medium">{item.quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="h-8 w-8 rounded-none hover:bg-muted"
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <p className="text-sm font-semibold text-foreground">Subtotal: ₦{(item.price * item.quantity * 1200).toFixed(2)}</p>
        </div>
      </div>
    </div>
  )
}
