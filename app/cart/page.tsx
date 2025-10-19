"use client"

import { useState, useEffect } from "react"
import { getCart, removeFromCart, updateCartQuantity, getCartTotal } from "@/lib/cart"
import Link from "next/link"
import { Trash2 } from "lucide-react"

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([])
  const [total, setTotal] = useState(0)

  useEffect(() => {
    setCart(getCart())
    setTotal(getCartTotal())
  }, [])

  const handleRemove = (variantId: number) => {
    removeFromCart(variantId)
    const updated = getCart()
    setCart(updated)
    setTotal(getCartTotal())
  }

  const handleQuantityChange = (variantId: number, quantity: number) => {
    updateCartQuantity(variantId, quantity)
    const updated = getCart()
    setCart(updated)
    setTotal(getCartTotal())
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Shopping Cart</h1>
        <p className="text-muted-foreground text-lg mb-8">Your cart is empty</p>
        <Link href="/category" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.productVariantId} className="card flex gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">
                    {item.color && `${item.color}`}
                    {item.size && ` - Size ${item.size}`}
                  </p>
                  <p className="font-bold text-accent mt-2">PKR {item.price}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQuantityChange(item.productVariantId, item.quantity - 1)}
                      className="btn-outline px-3 py-1 text-sm"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item.productVariantId, item.quantity + 1)}
                      className="btn-outline px-3 py-1 text-sm"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => handleRemove(item.productVariantId)}
                    className="text-error hover:bg-error hover:bg-opacity-10 p-2 rounded transition"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>

            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">PKR {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">TBD</span>
              </div>
            </div>

            <div className="flex justify-between mb-6 text-lg font-bold">
              <span>Total</span>
              <span>PKR {total.toFixed(2)}</span>
            </div>

            <Link href="/checkout" className="btn-primary w-full block text-center mb-3">
              Proceed to Checkout
            </Link>

            <Link href="/category" className="btn-secondary w-full block text-center">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
