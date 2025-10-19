"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/lib/auth"
import useSWR from "swr"
import { adminFetchSettings, adminUpdateSettings } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import { useForm } from "react-hook-form"

interface SettingsForm {
  whatsappNumber: string
  jazzcashAccount: string
  jazzcashName: string
  easypaisaAccount: string
  easypaisaName: string
  bankAccount: string
  bankIban: string
  bankName: string
}

export default function AdminSettingsPage() {
  const router = useRouter()
  const token = getToken()
  const [saving, setSaving] = useState(false)
  const { register, handleSubmit, reset } = useForm<any>()

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    }
  }, [token, router])

  const { data: settings } = useSWR(token ? "/api/admin/settings" : null, () => adminFetchSettings(token!))

  useEffect(() => {
    if (settings) {
      reset(settings)
    }
  }, [settings, reset])

  if (!token) return null

  const onSubmit = async (data: any) => {
    setSaving(true)
    try {
      await adminUpdateSettings(token, data)
      alert("Settings updated successfully")
    } catch (error) {
      alert("Failed to update settings")
    } finally {
      setSaving(false)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold">Settings</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6 max-w-2xl">
          <div>
            <h3 className="font-bold text-lg mb-4">WhatsApp</h3>
            <div>
              <label className="block text-sm font-semibold mb-2">WhatsApp Number</label>
              <input {...register("whatsappNumber")} className="input-field" placeholder="+923001234567" />
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-bold text-lg mb-4">Payment Methods</h3>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-3">JazzCash</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Account Number</label>
                    <input {...register("jazzcashAccount")} className="input-field" placeholder="03XXXXXXXXX" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Account Name</label>
                    <input {...register("jazzcashName")} className="input-field" placeholder="Store Name" />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">EasyPaisa</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Account Number</label>
                    <input {...register("easypaisaAccount")} className="input-field" placeholder="03YYYYYYYYY" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Account Name</label>
                    <input {...register("easypaisaName")} className="input-field" placeholder="Store Name" />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Bank Transfer</h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Account Number</label>
                    <input {...register("bankAccount")} className="input-field" placeholder="00-11111111-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">IBAN</label>
                    <input {...register("bankIban")} className="input-field" placeholder="PK00XXXXX" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Bank Name</label>
                    <input {...register("bankName")} className="input-field" placeholder="Bank Name" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </form>
      </div>
    </AdminLayout>
  )
}
