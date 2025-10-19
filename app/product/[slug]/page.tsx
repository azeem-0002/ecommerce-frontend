"use client"

import { useState } from "react"
import useSWR from "swr"
import { fetchProduct } from "@/lib/api"
import { addToCart } from "@/lib/cart"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { ShoppingCart, AlertCircle } from "lucide-react"

export default function ProductPage({ params }: { params: { slug: string } }) {
  const router = useRouter()
  const [selectedVariant, setSelectedVariant] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  const { data: product, isLoading } = useSWR(`/api/products/${params.slug}`, () => fetchProduct(params.slug))

  if (isLoading) return <div className="max-w-7xl mx-auto px-4 py-12">Loading...</div>
  if (!product) return <div className="max-w-7xl mx-auto px-4 py-12">Product not found</div>

  const handleAddToCart = () => {
    if (!selectedVariant) {
      alert("Please select a variant")
      return
    }

    addToCart({
      productId: product.id,
      productVariantId: selectedVariant.id,
      title: product.title,
      price: selectedVariant.price,
      size: selectedVariant.size,
      color: selectedVariant.color,
      quantity,
      imageUrl: product.images?.[0]?.url,
    })

    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          {product.images && product.images.length > 0 ? (
            <div className="space-y-4">
              {product.images.map((img: any, idx: number) => (
                <div key={idx} className="relative w-full h-96 bg-muted rounded-lg overflow-hidden">
                  <Image
                    src={img.url || "/placeholder.svg"}
                    alt={`${product.title} ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">No images available</p>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
          <p className="text-muted-foreground text-lg mb-6">{product.description}</p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="mb-8">
              <h3 className="font-bold mb-4">Select Variant</h3>
              <div className="space-y-3">
                {product.variants.map((variant: any) => (
                  <button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    className={`w-full p-4 border-2 rounded-lg transition text-left ${
                      selectedVariant?.id === variant.id
                        ? "border-accent bg-accent bg-opacity-10"
                        : "border-border hover:border-accent"
                    } ${variant.stock === 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                    disabled={variant.stock === 0}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">
                          {variant.color && `${variant.color}`}
                          {variant.size && ` - Size ${variant.size}`}
                        </p>
                        <p className="text-sm text-muted-foreground">SKU: {variant.sku}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-accent">PKR {variant.price}</p>
                        <p className="text-sm text-muted-foreground">
                          {variant.stock > 0 ? `${variant.stock} in stock` : "Out of stock"}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          {selectedVariant && (
            <div className="mb-8">
              <label className="block font-semibold mb-2">Quantity</label>
              <div className="flex items-center gap-4 mb-6">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="btn-outline px-4">
                  -
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(selectedVariant.stock, quantity + 1))}
                  className="btn-outline px-4"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={selectedVariant.stock === 0}
                className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>

              {addedToCart && <p className="text-success mt-4 text-center font-semibold">Added to cart!</p>}
            </div>
          )}

          {selectedVariant?.stock === 0 && (
            <div className="flex items-center gap-2 p-4 bg-error bg-opacity-10 text-error rounded-lg">
              <AlertCircle className="w-5 h-5" />
              <p>This variant is out of stock</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
