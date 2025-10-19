"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/lib/auth"
import useSWR from "swr"
import { adminFetchProducts, adminDeleteProduct, adminFetchCategories } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import Link from "next/link"
import { Trash2, Edit, Plus } from "lucide-react"

export default function AdminProductsPage() {
  const router = useRouter()
  const token = getToken()
  const [page, setPage] = useState(1)

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    }
  }, [token, router])

  const { data: productsData, mutate } = useSWR(token ? `/api/admin/products?page=${page}` : null, () =>
    adminFetchProducts(token!, { page }),
  )

  const { data: categoriesData } = useSWR(token ? "/api/admin/categories" : null, () =>
    adminFetchCategories(token!, 1, 100),
  )

  if (!token) return null

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return
    try {
      await adminDeleteProduct(token, id)
      mutate()
    } catch (error) {
      alert("Failed to delete product")
    }
  }

  const products = productsData?.data || []
  const categories = categoriesData?.data || []

  const categoryMap = categories.reduce((acc: any, cat: any) => {
    acc[cat.id] = cat.name
    return acc
  }, {})

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Products</h1>
          <Link href="/admin/products/new" className="btn-primary flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Add Product
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Title</th>
                  <th className="text-left py-3 px-4 font-semibold">Category</th>
                  <th className="text-left py-3 px-4 font-semibold">Variants</th>
                  <th className="text-left py-3 px-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product: any) => (
                  <tr key={product.id} className="border-b border-border hover:bg-muted transition">
                    <td className="py-3 px-4 font-semibold">{product.title}</td>
                    <td className="py-3 px-4 text-muted-foreground">{categoryMap[product.categoryId] || "Unknown"}</td>
                    <td className="py-3 px-4">{product.variants?.length || 0}</td>
                    <td className="py-3 px-4 flex gap-2">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="text-accent hover:text-primary transition"
                      >
                        <Edit className="w-5 h-5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="text-error hover:text-primary transition"
                      >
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
            <p className="text-muted-foreground mb-4">No products yet</p>
            <Link href="/admin/products/new" className="btn-primary inline-block">
              Create First Product
            </Link>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
