"use client"
import useSWR from "swr"
import { fetchCategories, fetchProducts } from "@/lib/api"
import ProductCard from "@/components/product-card"
import Link from "next/link"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export default function Home() {
  const { data: categoriesData } = useSWR("/api/categories", () => fetchCategories(1, 6))
  const { data: productsData } = useSWR("/api/products", () => fetchProducts({ limit: 8 }))

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-muted py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-balance mb-6">Premium Products for Modern Living</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover our curated collection of high-quality products, carefully selected for you.
          </p>
          <Link href="/category" className="btn-primary inline-block">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Categories */}
      {categoriesData?.data && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categoriesData.data.slice(0, 3).map((category: any) => (
              <Link key={category.id} href={`/category/${category.slug}`}>
                <div className="card hover:shadow-lg transition-shadow cursor-pointer p-8 text-center">
                  <h3 className="text-2xl font-bold">{category.name}</h3>
                  <p className="text-muted-foreground mt-2">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      {productsData?.data && (
        <section className="max-w-7xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Shop?</h2>
          <p className="text-lg mb-8 opacity-90">Browse our full collection and find what you love.</p>
          <Link
            href="/category"
            className="btn-primary bg-primary-foreground text-primary hover:opacity-90 inline-block"
          >
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  )
}
