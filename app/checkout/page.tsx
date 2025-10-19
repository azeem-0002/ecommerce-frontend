"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { getCart, clearCart } from "@/lib/cart"
import { createOrder, uploadFile } from "@/lib/api"
import { useForm } from "react-hook-form"
import { Upload, Check } from "lucide-react"

interface CheckoutForm {
  customerName: string
  customerPhone: string
  customerEmail: string
  shippingAddress: string
  paymentMethod: string
}

export default function CheckoutPage() {
  const router = useRouter()
  const [cart, setCart] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [screenshot, setScreenshot] = useState<File | null>(null)
  const [screenshotUrl, setScreenshotUrl] = useState<string>("")
  const [uploading, setUploading] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>()

  useEffect(() => {
    const cartItems = getCart()
    if (cartItems.length === 0) {
      router.push("/cart")
    }
    setCart(cartItems)
  }, [router])

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const result = await uploadFile(file)
      setScreenshotUrl(result.url)
      setScreenshot(file)
    } catch (error) {
      alert("Failed to upload screenshot")
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = async (data: CheckoutForm) => {
    setLoading(true)
    try {
      const orderData = {
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        customerEmail: data.customerEmail,
        shippingAddress: data.shippingAddress,
        items: cart.map((item) => ({
          productId: item.productId,
          productVariantId: item.productVariantId,
          quantity: item.quantity,
        })),
        paymentMethod: data.paymentMethod,
        paymentScreenshotUrl: screenshotUrl || undefined,
      }

      const response = await createOrder(orderData)
      clearCart()
      router.push(`/order/confirmation?orderNumber=${response.orderNumber}`)
    } catch (error: any) {
      alert(error.error || "Failed to create order")
    } finally {
      setLoading(false)
    }
  }

  const total = cart.reduce((sum, item) => sum + Number.parseFloat(item.price) * item.quantity, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <div className="card">
            <h3 className="font-bold text-lg mb-4">Customer Information</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name *</label>
                <input
                  {...register("customerName", { required: "Name is required" })}
                  className="input-field"
                  placeholder="Ali Khan"
                />
                {errors.customerName && <p className="text-error text-sm mt-1">{errors.customerName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone Number *</label>
                <input
                  {...register("customerPhone", {
                    required: "Phone is required",
                    pattern: { value: /^\+?92\d{10}$/, message: "Invalid Pakistani phone number" },
                  })}
                  className="input-field"
                  placeholder="+923001234567"
                />
                {errors.customerPhone && <p className="text-error text-sm mt-1">{errors.customerPhone.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Email (Optional)</label>
                <input
                  {...register("customerEmail")}
                  type="email"
                  className="input-field"
                  placeholder="ali@example.com"
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="card">
            <h3 className="font-bold text-lg mb-4">Shipping Address</h3>
            <textarea
              {...register("shippingAddress", { required: "Address is required" })}
              className="input-field"
              rows={4}
              placeholder="House #1, Street, City, Postal Code"
            />
            {errors.shippingAddress && <p className="text-error text-sm mt-1">{errors.shippingAddress.message}</p>}
          </div>

          {/* Payment Method */}
          <div className="card">
            <h3 className="font-bold text-lg mb-4">Payment Method</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                <input
                  {...register("paymentMethod", { required: "Select a payment method" })}
                  type="radio"
                  value="easypaisa"
                  className="w-4 h-4"
                />
                <span className="font-semibold">EasyPaisa</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                <input {...register("paymentMethod")} type="radio" value="jazzcash" className="w-4 h-4" />
                <span className="font-semibold">JazzCash</span>
              </label>
              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted transition">
                <input {...register("paymentMethod")} type="radio" value="bank" className="w-4 h-4" />
                <span className="font-semibold">Bank Transfer</span>
              </label>
            </div>
            {errors.paymentMethod && <p className="text-error text-sm mt-2">{errors.paymentMethod.message}</p>}
          </div>

          {/* Payment Screenshot */}
          <div className="card">
            <h3 className="font-bold text-lg mb-4">Payment Proof (Recommended)</h3>
            <label className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:bg-muted transition">
              <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              <p className="font-semibold">Upload Payment Screenshot</p>
              <p className="text-sm text-muted-foreground">PNG, JPG up to 5MB</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleScreenshotUpload}
                className="hidden"
                disabled={uploading}
              />
            </label>
            {screenshot && (
              <div className="mt-4 p-4 bg-success bg-opacity-10 rounded-lg flex items-center gap-2 text-success">
                <Check className="w-5 h-5" />
                <span>Screenshot uploaded successfully</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || cart.length === 0}
            className="btn-primary w-full disabled:opacity-50"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        </form>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>

            <div className="space-y-3 mb-6 pb-6 border-b border-border max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.productVariantId} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.title} x {item.quantity}
                  </span>
                  <span className="font-semibold">
                    PKR {(Number.parseFloat(item.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">PKR {total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>PKR {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
