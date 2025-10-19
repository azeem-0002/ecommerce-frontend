"use client"

import Link from "next/link"
import { useState } from "react"
import { ShoppingCart, Menu, X } from "lucide-react"
import { getCart } from "@/lib/cart"
import { useEffect } from "react"

export default function Header() {
  const [cartCount, setCartCount] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    setCartCount(getCart().length)
  }, [])

  return (
    <header className="border-b border-border sticky top-0 bg-background z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">
          Store
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 items-center">
          <Link href="/category" className="text-foreground hover:text-accent transition">
            Shop
          </Link>
          <Link href="/order/status" className="text-foreground hover:text-accent transition">
            Track Order
          </Link>
          <Link href="/admin/login" className="text-foreground hover:text-accent transition">
            Admin
          </Link>
        </nav>

        {/* Cart Icon */}
        <div className="flex items-center gap-4">
          <Link href="/cart" className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-border p-4 flex flex-col gap-4">
          <Link href="/category" className="text-foreground hover:text-accent transition">
            Shop
          </Link>
          <Link href="/order/status" className="text-foreground hover:text-accent transition">
            Track Order
          </Link>
          <Link href="/admin/login" className="text-foreground hover:text-accent transition">
            Admin
          </Link>
        </nav>
      )}
    </header>
  )
}
