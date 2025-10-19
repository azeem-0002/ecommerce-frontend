"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/lib/auth"
import useSWR from "swr"
import { adminFetchOrders, adminFetchCategories, adminFetchProducts } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import Link from "next/link"

export default function AdminDashboardPage() {
  const router = useRouter()
  const token = getToken()

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    }
  }, [token, router])

  const { data: ordersData } = useSWR(token ? "/api/admin/orders" : null, () => adminFetchOrders(token!, { limit: 5 }))
  const { data: categoriesData } = useSWR(token ? "/api/admin/categories" : null, () =>
    adminFetchCategories(token!, 1, 100),
  )
  const { data: productsData } = useSWR(token ? "/api/admin/products" : null, () =>
    adminFetchProducts(token!, { limit: 100 }),
  )

  if (!token) return null

  const orders = ordersData?.data || []
  const categories = categoriesData?.data || []
  const products = productsData?.data || []
  const pendingOrders = orders.filter((o: any) => o.status === "pending").length
  const confirmedOrders = orders.filter((o: any) => o.status === "confirmed").length

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back to your store</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <p className="text-muted-foreground text-sm mb-2">Total Categories</p>
            <p className="text-4xl font-bold">{categories.length}</p>
          </div>
          <div className="card">
            <p className="text-muted-foreground text-sm mb-2">Total Products</p>
            <p className="text-4xl font-bold">{products.length}</p>
          </div>
          <div className="card">
            <p className="text-muted-foreground text-sm mb-2">Pending Orders</p>
            <p className="text-4xl font-bold">{pendingOrders}</p>
          </div>
          <div className="card">
            <p className="text-muted-foreground text-sm mb-2">Confirmed Orders</p>
            <p className="text-4xl font-bold">{confirmedOrders}</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">Recent Orders</h3>
            <Link href="/admin/orders" className="text-accent hover:text-primary transition">
              View All
            </Link>
          </div>

          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Order #</th>
                    <th className="text-left py-3 px-4 font-semibold">Customer</th>
                    <th className="text-left py-3 px-4 font-semibold">Amount</th>
                    <th className="text-left py-3 px-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order: any) => (
                    <tr key={order.id} className="border-b border-border hover:bg-muted transition">
                      <td className="py-3 px-4 font-mono">{order.orderNumber}</td>
                      <td className="py-3 px-4">{order.customerName}</td>
                      <td className="py-3 px-4 font-semibold">PKR {order.totalAmount}</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent bg-opacity-10 text-accent">
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No orders yet</p>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin/products" className="card hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-bold text-lg mb-2">Manage Products</h3>
            <p className="text-muted-foreground">Add, edit, or remove products from your store</p>
          </Link>
          <Link href="/admin/categories" className="card hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-bold text-lg mb-2">Manage Categories</h3>
            <p className="text-muted-foreground">Organize your products into categories</p>
          </Link>
          <Link href="/admin/orders" className="card hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-bold text-lg mb-2">View Orders</h3>
            <p className="text-muted-foreground">Track and manage customer orders</p>
          </Link>
          <Link href="/admin/settings" className="card hover:shadow-lg transition-shadow cursor-pointer">
            <h3 className="font-bold text-lg mb-2">Settings</h3>
            <p className="text-muted-foreground">Configure payment methods and store details</p>
          </Link>
        </div>
      </div>
    </AdminLayout>
  )
}
