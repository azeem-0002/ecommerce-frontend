"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { getToken } from "@/lib/auth"
import { adminCreateProduct, adminFetchCategories } from "@/lib/api"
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

interface Variant {
  color: string
  size: string
  sku: string
  price: number
  stock: number
}

export default function NewProductPage() {
  const router = useRouter()
  const token = getToken()
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState<any[]>([])
  const [variants, setVariants] = useState<Variant[]>([])
  const [newVariant, setNewVariant] = useState<Variant>({
    color: "",
    size: "",
    sku: "",
    price: 0,
    stock: 0,
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductForm>()

  useEffect(() => {
    if (!token) {
      router.push("/admin/login")
    } else {
      loadCategories()
    }
  }, [token, router])

  const loadCategories = async () => {
    try {
      const data = await adminFetchCategories(token!, 1, 100)
      setCategories(Array.isArray(data) ? data : data.data || [])
    } catch (error) {
      console.log("[v0] Failed to load categories:", error)
      alert("Failed to load categories")
    }
  }

  const addVariant = () => {
    if (!newVariant.sku || newVariant.price <= 0) {
      alert("Please fill all required variant fields (SKU and Price)")
      return
    }
    setVariants([...variants, newVariant])
    setNewVariant({ color: "", size: "", sku: "", price: 0, stock: 0 })
  }

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: ProductForm) => {
    if (variants.length === 0) {
      alert("Please add at least one variant")
      return
    }

    setLoading(true)
    try {
      await adminCreateProduct(token, {
        ...data,
        categoryId: Number.parseInt(data.categoryId as any),
        variants,
      })
      router.push("/admin/products")
    } catch (error: any) {
      console.log("[v0] Product creation error:", error)
      alert(error.error || "Failed to create product")
    } finally {
      setLoading(false)
    }
  }

  if (!token) return null

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="text-accent hover:text-primary transition">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-4xl font-bold">Create Product</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Info */}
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
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))
                ) : (
                  <option disabled>No categories available</option>
                )}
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

          {/* Variants */}
          <div className="card space-y-4">
            <h3 className="font-bold text-lg">Variants</h3>

            <div className="space-y-3 p-4 bg-muted rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Color</label>
                  <input
                    type="text"
                    value={newVariant.color}
                    onChange={(e) => setNewVariant({ ...newVariant, color: e.target.value })}
                    className="input-field"
                    placeholder="e.g., Red"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Size</label>
                  <input
                    type="text"
                    value={newVariant.size}
                    onChange={(e) => setNewVariant({ ...newVariant, size: e.target.value })}
                    className="input-field"
                    placeholder="e.g., M"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">SKU *</label>
                  <input
                    type="text"
                    value={newVariant.sku}
                    onChange={(e) => setNewVariant({ ...newVariant, sku: e.target.value })}
                    className="input-field"
                    placeholder="SKU123"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Price (PKR) *</label>
                  <input
                    type="number"
                    value={newVariant.price}
                    onChange={(e) => setNewVariant({ ...newVariant, price: Number.parseFloat(e.target.value) })}
                    className="input-field"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Stock</label>
                  <input
                    type="number"
                    value={newVariant.stock}
                    onChange={(e) => setNewVariant({ ...newVariant, stock: Number.parseInt(e.target.value) })}
                    className="input-field"
                    placeholder="0"
                  />
                </div>
              </div>
              <button type="button" onClick={addVariant} className="btn-secondary w-full">
                Add Variant
              </button>
            </div>

            {variants.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-semibold">Added Variants:</h4>
                {variants.map((variant, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div className="text-sm">
                      <p className="font-semibold">
                        {variant.color}
                        {variant.size && ` - Size ${variant.size}`}
                      </p>
                      <p className="text-muted-foreground">
                        SKU: {variant.sku} | PKR {variant.price} | Stock: {variant.stock}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeVariant(idx)}
                      className="text-error hover:text-primary transition"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <button type="submit" disabled={loading} className="btn-primary disabled:opacity-50">
              {loading ? "Creating..." : "Create Product"}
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
