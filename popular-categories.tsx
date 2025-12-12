"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"

const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Laptops, phones, and gadgets",
    icon: "📱",
  },
  {
    id: 2,
    name: "Home & Garden",
    description: "Furniture and home decor",
    icon: "🏠",
  },
  {
    id: 3,
    name: "Sports & Outdoors",
    description: "Sports equipment and gear",
    icon: "⚽",
  },
  {
    id: 4,
    name: "Fashion",
    description: "Clothing and accessories",
    icon: "👕",
  },
  {
    id: 5,
    name: "Beauty & Personal Care",
    description: "Skincare and cosmetics",
    icon: "💄",
  },
  {
    id: 6,
    name: "Kitchen Appliances",
    description: "Cooking equipment",
    icon: "🍳",
  },
]

export default function PopularCategories() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="space-y-2 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Most popular categories</h2>
          <div className="h-1 w-24 bg-primary rounded"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="h-full hover:border-primary transition cursor-pointer group bg-card border-border">
                <CardContent className="p-6 space-y-3">
                  <div className="text-4xl">{category.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition">
                      {category.name}
                    </h3>
                    <p className="text-sm text-foreground/60">{category.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
