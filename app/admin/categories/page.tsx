"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/lib/auth"
import useSWR from "swr"
import { adminFetchCategories, adminCreateCategory, adminDeleteCategory } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import { Trash2, Plus } from "lucide-react"
import { useForm } from "react-hook-form"

interface CategoryForm {
  name: string
  slug: string
  description: string
}

export default function AdminCategoriesPage() {
  const router = useRouter()
  const token = getToken()
  const [showForm, setShowForm] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryForm>()

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    }
  }, [token, router])

  const { data: categoriesData, mutate } = useSWR(token ? "/api/admin/categories" : null, () =>
    adminFetchCategories(token!),
  )

  if (!token) return null

  const onSubmit = async (data: CategoryForm) => {
    try {
      await adminCreateCategory(token, data)
      reset()
      setShowForm(false)
      mutate()
    } catch (error) {
      alert("Failed to create category")
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return
    try {
      await adminDeleteCategory(token, id)
      mutate()
    } catch (error) {
      alert("Failed to delete category")
    }
  }

  const categories = categoriesData?.data || []

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Categories</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add Category
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit(onSubmit)} className="card space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                {...register("name", { required: "Name is required" })}
                className="input-field"
                placeholder="Men Wear"
              />
              {errors.name && <p className="text-error text-sm mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Slug</label>
              <input
                {...register("slug", { required: "Slug is required" })}
                className="input-field"
                placeholder="men-wear"
              />
              {errors.slug && <p className="text-error text-sm mt-1">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                {...register("description")}
                className="input-field"
                rows={3}
                placeholder="Category description"
              />
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn-primary">
                Create Category
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        )}

        {categories.length > 0 ? (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Name</th>
                  <th className="text-left py-3 px-4 font-semibold">Slug</th>
                  <th className="text-left py-3 px-4 font-semibold">Description</th>
                  <th className="text-left py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat: any) => (
                  <tr key={cat.id} className="border-b border-border hover:bg-muted transition">
                    <td className="py-3 px-4 font-semibold">{cat.name}</td>
                    <td className="py-3 px-4 text-muted-foreground">{cat.slug}</td>
                    <td className="py-3 px-4 text-muted-foreground text-xs">{cat.description}</td>
                    <td className="py-3 px-4">
                      <button onClick={() => handleDelete(cat.id)} className="text-error hover:text-primary transition">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-muted-foreground">No categories yet</p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
