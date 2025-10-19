"use client"

import { useState } from "react"
import useSWR from "swr"
import { fetchCategories, fetchProducts } from "@/lib/api"
import ProductCard from "@/components/product-card"

export default function CategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [page, setPage] = useState(1)
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 })

  const { data: categoriesData } = useSWR("/api/categories", () => fetchCategories(1, 50))
  const { data: productsData } = useSWR(
    `/api/products?page=${page}&categoryId=${selectedCategory || ""}&price_min=${priceRange.min}&price_max=${priceRange.max}`,
    () =>
      fetchProducts({
        page,
        categoryId: selectedCategory || undefined,
        price_min: priceRange.min,
        price_max: priceRange.max,
      }),
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shop All Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <div className="md:col-span-1">
          <div className="card">
            <h3 className="font-bold mb-4">Categories</h3>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setSelectedCategory(null)
                  setPage(1)
                }}
                className={`block w-full text-left px-3 py-2 rounded transition ${
                  selectedCategory === null ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                }`}
              >
                All Products
              </button>
              {categoriesData?.data?.map((cat: any) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id)
                    setPage(1)
                  }}
                  className={`block w-full text-left px-3 py-2 rounded transition ${
                    selectedCategory === cat.id ? "bg-accent text-accent-foreground" : "hover:bg-muted"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="card mt-6">
            <h3 className="font-bold mb-4">Price Range</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">Min: PKR {priceRange.min}</label>
                <input
                  type="range"
                  min="0"
                  max="100000"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: Number.parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Max: PKR {priceRange.max}</label>
                <input
                  type="range"
                  min="0"
                  max="100000"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: Number.parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="md:col-span-3">
          {productsData?.data && productsData.data.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {productsData.data.map((product: any) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    slug={product.slug}
                    title={product.title}
                    price={product.variants?.[0]?.price || "0"}
                    image={product.images?.[0]?.url}
                  />
                ))}
              </div>

              {/* Pagination */}
              {productsData.meta && (
                <div className="flex justify-center gap-2">
                  {page > 1 && (
                    <button onClick={() => setPage(page - 1)} className="btn-outline">
                      Previous
                    </button>
                  )}
                  <span className="px-4 py-2 text-muted-foreground">
                    Page {page} of {Math.ceil(productsData.meta.total / productsData.meta.limit)}
                  </span>
                  {page < Math.ceil(productsData.meta.total / productsData.meta.limit) && (
                    <button onClick={() => setPage(page + 1)} className="btn-outline">
                      Next
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
