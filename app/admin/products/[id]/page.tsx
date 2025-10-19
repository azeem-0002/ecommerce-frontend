"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { getToken } from "@/lib/auth"
import { adminFetchProduct, adminUpdateProduct, adminFetchCategories } from "@/lib/api"
import AdminLayout from "@/components/admin-layout"
import { useForm } from "react-hook-form"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

interface ProductForm {
  title: string
  description: string
  categoryId: number
  slug: string
}

export default function EditProductPage() {
  const router = useRouter()
  const params = useParams()
  const token = getToken()
  const [loading, setLoading] = useState(false)
  const [product, setProduct] = useState<any>(null)
  const [categories, setCategories] = useState<any[]>([])
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductForm>()

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    } else {
      loadData()
    }
  }, [token, router])

  const loadData = async () => {
    try {
      const [productData, categoriesData] = await Promise.all([
        adminFetchProduct(token!, Number(params.id)),
        adminFetchCategories(token!, 1, 100),
      ])
      setProduct(productData)
      setCategories(categoriesData.data || [])
      reset({
        title: productData.title,
        description: productData.description,
        categoryId: productData.categoryId,
        slug: productData.slug,
      })
    } catch (error) {
      alert("Failed to load product")
    }
  }

  const onSubmit = async (data: ProductForm) => {
    setLoading(true)
    try {
      await adminUpdateProduct(token, Number(params.id), {
        ...data,
        categoryId: Number.parseInt(data.categoryId as any),
      })
      router.push("/admin/products")
    } catch (error: any) {
      alert(error.error || "Failed to update product")
    } finally {
      setLoading(false)
    }
  }

  if (!token || !product) return null

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="text-accent hover:text-primary transition">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-4xl font-bold">Edit Product</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="card space-y-4">
            <h3 className="font-bold text-lg">Basic Information</h3>

            <div>
              <label className="block text-sm font-semibold mb-2">Title *</label>
              <input
                {...register("title", { required: "Title is required" })}
                className="input-field"
                placeholder="Product Title"
              />
              {errors.title && <p className="text-error text-sm mt-1">{errors.title.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Slug *</label>
              <input
                {...register("slug", { required: "Slug is required" })}
                className="input-field"
                placeholder="product-slug"
              />
              {errors.slug && <p className="text-error text-sm mt-1">{errors.slug.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Category *</label>
              <select {...register("categoryId", { required: "Category is required" })} className="input-field">
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && <p className="text-error text-sm mt-1">{errors.categoryId.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Description</label>
              <textarea
                {...register("description")}
                className="input-field"
                rows={4}
                placeholder="Product description"
              />
            </div>
          </div>

          <div className="card">
            <h3 className="font-bold text-lg mb-4">Variants</h3>
            <p className="text-muted-foreground text-sm mb-4">
              To manage variants, use the variant management API or create a new product.
            </p>
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                {product.variants.map((variant: any) => (
                  <div key={variant.id} className="p-3 bg-muted rounded-lg">
                    <p className="font-semibold">
                      {variant.color}
                      {variant.size && ` - Size ${variant.size}`}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      SKU: {variant.sku} | PKR {variant.price} | Stock: {variant.stock}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? "Updating..." : "Update Product"}
            </button>
            <Link href="/admin/products" className="btn-secondary">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </AdminLayout>
  )
}
