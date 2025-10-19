"use client"

import { useState } from "react"
import { fetchOrderStatus } from "@/lib/api"
import { useForm } from "react-hook-form"

interface StatusForm {
  orderNumber: string
  phone: string
}

export default function OrderStatusPage() {
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StatusForm>()

  const onSubmit = async (data: StatusForm) => {
    setLoading(true)
    setError("")
    setOrder(null)

    try {
      const result = await fetchOrderStatus(data.orderNumber, data.phone)
      setOrder(result)
    } catch (err: any) {
      setError(err.error || "Order not found")
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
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

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Track Your Order</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="card mb-8">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Order Number *</label>
            <input
              {...register("orderNumber", { required: "Order number is required" })}
              className="input-field"
              placeholder="ORD-20251016-0001"
            />
            {errors.orderNumber && <p className="text-error text-sm mt-1">{errors.orderNumber.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Phone Number *</label>
            <input
              {...register("phone", { required: "Phone number is required" })}
              className="input-field"
              placeholder="+923001234567"
            />
            {errors.phone && <p className="text-error text-sm mt-1">{errors.phone.message}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Searching..." : "Track Order"}
          </button>
        </div>
      </form>

      {error && (
        <div className="card bg-error bg-opacity-10 text-error mb-8">
          <p className="font-semibold">{error}</p>
        </div>
      )}

      {order && (
        <div className="card">
          <h3 className="font-bold text-lg mb-4">Order Details</h3>

          <div className="space-y-4 mb-6 pb-6 border-b border-border">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order Number</span>
              <span className="font-semibold">{order.orderNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                {order.status.replace("_", " ").toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Amount</span>
              <span className="font-semibold">PKR {order.totalAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment Method</span>
              <span className="font-semibold capitalize">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Order Date</span>
              <span className="font-semibold">{new Date(order.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm">
            {order.status === "pending" &&
              "Your order is awaiting payment. Please send payment and WhatsApp the screenshot."}
            {order.status === "payment_received" && "Payment received! Your order is being processed."}
            {order.status === "confirmed" && "Your order has been confirmed and will be shipped soon."}
            {order.status === "shipped" && "Your order is on its way!"}
            {order.status === "delivered" && "Your order has been delivered. Thank you for shopping with us!"}
          </p>
        </div>
      )}
    </div>
  )
}
