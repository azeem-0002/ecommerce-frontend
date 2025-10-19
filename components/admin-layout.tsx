"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getToken, clearToken } from "@/lib/auth"
import Link from "next/link"
import { LogOut, Menu, X } from "lucide-react"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [token, setTokenState] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const t = getToken()
    if (!t) {
      router.push("/admin/login")
    }
    setTokenState(t)
  }, [router])

  const handleLogout = () => {
    clearToken()
    router.push("/admin/login")
  }

  if (!token) return null

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`${mobileMenuOpen ? "block" : "hidden"} md:block w-full md:w-64 bg-primary text-primary-foreground p-6 fixed md:relative z-40 h-screen overflow-y-auto`}
      >
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Admin</h1>
          <button onClick={() => setMobileMenuOpen(false)} className="md:hidden">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="space-y-2 mb-8">
          <Link
            href="/admin/dashboard"
            className="block px-4 py-2 rounded hover:bg-primary-foreground hover:text-primary transition"
          >
            Dashboard
          </Link>
          <Link
            href="/admin/products"
            className="block px-4 py-2 rounded hover:bg-primary-foreground hover:text-primary transition"
          >
            Products
          </Link>
          <Link
            href="/admin/categories"
            className="block px-4 py-2 rounded hover:bg-primary-foreground hover:text-primary transition"
          >
            Categories
          </Link>
          <Link
            href="/admin/orders"
            className="block px-4 py-2 rounded hover:bg-primary-foreground hover:text-primary transition"
          >
            Orders
          </Link>
          <Link
            href="/admin/settings"
            className="block px-4 py-2 rounded hover:bg-primary-foreground hover:text-primary transition"
          >
            Settings
          </Link>
        </nav>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-2 rounded hover:bg-primary-foreground hover:text-primary transition"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden mb-6">
          <Menu className="w-6 h-6" />
        </button>
        {children}
      </main>
    </div>
  )
}
