"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/lib/auth"
import useSWR from "swr"
import { adminFetchOrders } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import Link from "next/link"

export default function AdminOrdersPage() {
  const router = useRouter()
  const token = getToken()
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState("")

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    }
  }, [token, router])

  const { data: ordersData } = useSWR(token ? `/api/admin/orders?page=${page}&status=${statusFilter}` : null, () =>
    adminFetchOrders(token!, { page, status: statusFilter || undefined }),
  )

  if (!token) return null

  const orders = ordersData?.data || []

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold">Orders</h1>

        <div className="card">
          <label className="block text-sm font-semibold mb-2">Filter by Status</label>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value)
              setPage(1)
            }}
            className="input-field"
          >
            <option value="">All Orders</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="payment_received">Payment Received</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
          </select>
        </div>

        {orders.length > 0 ? (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Order #</th>
                  <th className="text-left py-3 px-4 font-semibold">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold">Status</th>
                  <th className="text-left py-3 px-4 font-semibold">Date</th>
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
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
                    <td className="py-3 px-4 text-muted-foreground text-xs">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">
                      <Link href={`/admin/orders/${order.id}`} className="text-accent hover:text-primary transition">
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-muted-foreground">No orders found</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
