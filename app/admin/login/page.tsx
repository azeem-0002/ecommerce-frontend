"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { adminLogin } from "@/lib/api"
import { setToken } from "@/lib/auth"
import { useForm } from "react-hook-form"

interface LoginForm {
  email: string
  password: string
}

export default function AdminLoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>()

  const onSubmit = async (data: LoginForm) => {
    setLoading(true)
    setError("")

    try {
      const response = await adminLogin(data.email, data.password)
      setToken(response.token)
      router.push("/admin/dashboard")
    } catch (err: any) {
      setError(err.error || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4">
      <div className="card w-full max-w-md">
        <h1 className="text-3xl font-bold mb-2 text-center">Admin Login</h1>
        <p className="text-muted-foreground text-center mb-8">Sign in to manage your store</p>

        {error && (
          <div className="bg-error bg-opacity-10 text-error p-4 rounded-lg mb-6">
            <p className="font-semibold">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2">Email</label>
            <input
              {...register("email", { required: "Email is required", type: "email" })}
              type="email"
              className="input-field"
              placeholder="admin@example.com"
            />
            {errors.email && <p className="text-error text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Password</label>
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              className="input-field"
              placeholder="••••••••"
            />
            {errors.password && <p className="text-error text-sm mt-1">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  )
}
