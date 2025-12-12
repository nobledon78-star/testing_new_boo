"use client"
import { Search } from "lucide-react"

export default function Hero() {
  const categories = [
    "Electronics",
    "Home & Garden",
    "Sports & Outdoors",
    "Fashion",
    "Beauty & Personal Care",
    "Kitchen Appliances",
  ]

  return (
    <section className="relative bg-gradient-to-b from-background to-background/50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Main Hero Content */}
        <div className="text-center space-y-6 mb-12">
          <div className="space-y-3">
            <p className="text-sm md:text-base text-primary font-medium">Trusted by thousands</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
              Top-rated and highly-curated.
            </h1>
            <p className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto">
              Online shopping shouldn't feel like work. Let us find you the best products according to your needs.
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex justify-center pt-4">
            <div className="w-full max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full px-5 py-3 rounded-full bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary pr-12"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 transition">
                  <Search size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 justify-center mb-8">
          <span className="text-sm text-foreground/60 self-center">Popular categories:</span>
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 rounded-full border border-border text-foreground/80 hover:border-primary hover:text-primary transition text-sm font-medium"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
