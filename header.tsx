"use client"

import type React from "react"

import Link from "next/link"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function Header() {
  const router = useRouter()
  const [searchValue, setSearchValue] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchValue.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchValue)}`)
      setSearchValue("")
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-primary text-primary-foreground font-bold text-lg">
              BOO
            </div>
            <span className="hidden font-bold text-lg sm:inline">Best Online Offers</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-foreground/70 hover:text-foreground transition">
              Home
            </Link>
            <Link href="/categories" className="text-sm text-foreground/70 hover:text-foreground transition">
              Categories
            </Link>
            <Link href="/search" className="text-sm text-foreground/70 hover:text-foreground transition">
              Search
            </Link>
            <Link href="/about" className="text-sm text-foreground/70 hover:text-foreground transition">
              About Us
            </Link>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-xs mx-4 md:mx-0">
            <div className="relative">
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 rounded-full bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 transition"
              >
                <Search size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </header>
  )
}
