"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { getToken } from "@/lib/auth"
import { adminFetchOrder, adminUpdateOrder } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function AdminOrderDetailPage() {
  const router = useRouter()
  const params = useParams()
  const token = getToken()
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState("")

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    } else {
      loadOrder()
    }
  }, [token, router])

  const loadOrder = async () => {
    try {
      const data = await adminFetchOrder(token!, Number(params.id))
      setOrder(data)
      setStatus(data.status)
    } catch (error) {
      alert("Failed to load order")
    }
  }

  const handleStatusUpdate = async () => {
    if (status === order.status) {
      alert("No changes to save")
      return
    }

    setLoading(true)
    try {
      await adminUpdateOrder(token, Number(params.id), { status })
      setOrder({ ...order, status })
      alert("Order status updated successfully")
    } catch (error: any) {
      alert(error.error || "Failed to update order")
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (s: string) => {
    switch (s) {
      case "pending":
        return "bg-warning bg-opacity-10 text-warning"
      case "confirmed":
        return "bg-accent bg-opacity-10 text-accent"
      case "payment_received":
        return "bg-success bg-opacity-10 text-success"
      case "shipped":
        return "bg-accent bg-opacity-10 text-accent"
      case "delivered":
        return "bg-success bg-opacity-10 text-success"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  if (!token || !order) return null

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/orders" className="text-accent hover:text-primary transition">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-4xl font-bold">Order Details</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Info */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4">Order Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order Number</span>
                  <span className="font-mono font-semibold">{order.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Order Date</span>
                  <span className="font-semibold">{new Date(order.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Amount</span>
                  <span className="font-bold text-lg">PKR {order.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Customer Info */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4">Customer Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-muted-foreground text-sm">Name</p>
                  <p className="font-semibold">{order.customerName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground text-sm">Phone</p>
                  <p className="font-semibold">{order.customerPhone}</p>
                </div>
                {order.customerEmail && (
                  <div>
                    <p className="text-muted-foreground text-sm">Email</p>
                    <p className="font-semibold">{order.customerEmail}</p>
                  </div>
                )}
                <div>
                  <p className="text-muted-foreground text-sm">Shipping Address</p>
                  <p className="font-semibold">{order.shippingAddress}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.items && order.items.length > 0 ? (
                  order.items.map((item: any, idx: number) => (
                    <div key={idx} className="flex justify-between items-start p-3 bg-muted rounded-lg">
                      <div>
                        <p className="font-semibold">{item.productTitle}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">PKR {item.price}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground">No items</p>
                )}
              </div>
            </div>

            {/* Payment Info */}
            <div className="card">
              <h3 className="font-bold text-lg mb-4">Payment Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Method</span>
                  <span className="font-semibold capitalize">{order.paymentMethod}</span>
                </div>
                {order.paymentScreenshotUrl && (
                  <div>
                    <p className="text-muted-foreground text-sm mb-2">Payment Screenshot</p>
                    <a
                      href={order.paymentScreenshotUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-primary transition text-sm"
                    >
                      View Screenshot
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <h3 className="font-bold text-lg mb-4">Update Status</h3>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Current Status</label>
                <div
                  className={`px-3 py-2 rounded-full text-sm font-semibold text-center ${getStatusColor(order.status)}`}
                >
                  {order.status.replace("_", " ").toUpperCase()}
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Change Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field">
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="payment_received">Payment Received</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                </select>
              </div>

              <button
                onClick={handleStatusUpdate}
                disabled={loading || status === order.status}
                className="btn-primary w-full disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Status"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
