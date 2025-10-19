"use client"

import { useSearchParams } from "next/navigation"
import { useState } from "react"
import useSWR from "swr"
import { adminFetchSettings } from "@/lib/api"
import Link from "next/link"
import { Copy, Check, MessageCircle } from "lucide-react"

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("orderNumber")
  const [copied, setCopied] = useState<string | null>(null)

  const { data: settings } = useSWR("/api/admin/settings", () => adminFetchSettings(""))

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  if (!orderNumber) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-error">Order number not found</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="card text-center mb-8">
        <div className="text-6xl mb-4">✓</div>
        <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-muted-foreground text-lg">Thank you for your order</p>
      </div>

      <div className="card mb-8">
        <h3 className="font-bold text-lg mb-4">Order Number</h3>
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <span className="font-mono font-bold text-lg">{orderNumber}</span>
          <button
            onClick={() => copyToClipboard(orderNumber, "orderNumber")}
            className="text-accent hover:text-primary transition"
          >
            {copied === "orderNumber" ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="card mb-8">
        <h3 className="font-bold text-lg mb-4">Payment Instructions</h3>
        <p className="text-muted-foreground mb-6">
          Please send payment to one of the accounts below and share the screenshot via WhatsApp.
        </p>

        <div className="space-y-4">
          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-semibold mb-2">EasyPaisa</h4>
            <p className="text-muted-foreground text-sm mb-2">Account: 03XXXXXXXXX</p>
            <button
              onClick={() => copyToClipboard("03XXXXXXXXX", "easypaisa")}
              className="text-accent text-sm hover:text-primary transition flex items-center gap-1"
            >
              {copied === "easypaisa" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy Account
            </button>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-semibold mb-2">JazzCash</h4>
            <p className="text-muted-foreground text-sm mb-2">Account: 03YYYYYYYYY</p>
            <button
              onClick={() => copyToClipboard("03YYYYYYYYY", "jazzcash")}
              className="text-accent text-sm hover:text-primary transition flex items-center gap-1"
            >
              {copied === "jazzcash" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy Account
            </button>
          </div>

          <div className="p-4 border border-border rounded-lg">
            <h4 className="font-semibold mb-2">Bank Transfer</h4>
            <p className="text-muted-foreground text-sm mb-2">Account: 00-11111111-2</p>
            <button
              onClick={() => copyToClipboard("00-11111111-2", "bank")}
              className="text-accent text-sm hover:text-primary transition flex items-center gap-1"
            >
              {copied === "bank" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              Copy Account
            </button>
          </div>
        </div>
      </div>

      <div className="card mb-8">
        <h3 className="font-bold text-lg mb-4">Next Steps</h3>
        <ol className="space-y-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="font-bold text-primary">1.</span>
            <span>Send payment to the account above</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-primary">2.</span>
            <span>Take a screenshot of the payment confirmation</span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-primary">3.</span>
            <span>Send the screenshot to our WhatsApp number</span>
          </li>
        </ol>
      </div>

      <a
        href={`https://wa.me/923001234567?text=Order%20${orderNumber}%20payment%20confirmation`}
        className="btn-primary w-full flex items-center justify-center gap-2 mb-4"
      >
        <MessageCircle className="w-5 h-5" />
        Send via WhatsApp
      </a>

      <Link href="/order/status" className="btn-secondary w-full block text-center">
        Track Order Status
      </Link>
    </div>
  )
}
