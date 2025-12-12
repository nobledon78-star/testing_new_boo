"use client"

import Header from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"

// Sample detailed product data
const productData: Record<number, any> = {
  1: {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: "$45.99",
    originalPrice: "$89.99",
    rating: 4.5,
    reviews: 328,
    image: "/wireless-headphones.png",
    category: "Electronics",
    description:
      "Experience premium sound quality with these wireless Bluetooth headphones. Features active noise cancellation, 30-hour battery life, and comfortable ear cups for extended wear.",
    features: [
      "Active Noise Cancellation (ANC)",
      "30-hour battery life",
      "Bluetooth 5.0 connectivity",
      "Comfortable over-ear design",
      "Built-in microphone for calls",
      "Foldable design for portability",
    ],
    amazon: "https://amazon.in/s?k=wireless+headphones",
    flipkart: "https://www.flipkart.com/search?q=wireless+headphones",
  },
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const productId = Number.parseInt(params.id)
  const product = productData[productId as keyof typeof productData]

  if (!product) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-background">
          <div className="container mx-auto px-4 py-12">
            <p className="text-foreground">Product not found</p>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-foreground/60 mb-8">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-primary">
              Categories
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.category}</span>
          </div>

          {/* Product Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left: Product Image */}
            <div>
              <Card className="bg-card border-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="w-full bg-muted">
                    <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-auto" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-3">{product.name}</h1>

                {/* Rating */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex gap-1">
                    {"★".repeat(Math.floor(product.rating))}
                    {"☆".repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className="text-lg text-foreground/70">
                    {product.rating} out of 5 ({product.reviews} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl font-bold text-primary">{product.price}</span>
                  <span className="text-lg text-foreground/60 line-through">{product.originalPrice}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <p className="text-foreground/80 text-lg leading-relaxed">{product.description}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-bold text-foreground mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start gap-3 text-foreground/80">
                      <span className="text-primary font-bold mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Affiliate Links - CTA */}
              <div className="pt-6 border-t border-border space-y-3">
                <p className="text-sm text-foreground/60">Available on:</p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={product.amazon}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-center hover:bg-primary/80 transition"
                  >
                    View on Amazon
                  </a>
                  <a
                    href={product.flipkart}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-4 rounded-lg border-2 border-primary text-primary font-bold text-center hover:bg-primary/10 transition"
                  >
                    View on Flipkart
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
