import Link from "next/link"
import Image from "next/image"

interface ProductCardProps {
  id: number
  slug: string
  title: string
  price: string
  image?: string
}

export default function ProductCard({ id, slug, title, price, image }: ProductCardProps) {
  return (
    <Link href={`/product/${slug}`}>
      <div className="card hover:shadow-lg transition-shadow cursor-pointer">
        {image && (
          <div className="relative w-full h-48 mb-4 bg-muted rounded-lg overflow-hidden">
            <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
          </div>
        )}
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        <p className="text-accent font-bold text-lg">PKR {price}</p>
      </div>
    </Link>
  )
}
