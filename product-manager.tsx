"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Edit2, Plus } from "lucide-react"

interface Product {
  id: number
  name: string
  price: string
  category: string
  rating: number
  amazon: string
  flipkart: string
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: "$45.99",
    category: "Electronics",
    rating: 4.5,
    amazon: "https://amazon.in/s?k=wireless+headphones",
    flipkart: "https://www.flipkart.com/search?q=wireless+headphones",
  },
  {
    id: 2,
    name: "Memory Foam Pillow",
    price: "$28.99",
    category: "Home & Garden",
    rating: 4.4,
    amazon: "https://amazon.in/s?k=memory+foam+pillow",
    flipkart: "https://www.flipkart.com/search?q=memory+foam+pillow",
  },
]

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [isAddingProduct, setIsAddingProduct] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState<Partial<Product>>({})

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.category) {
      alert("Please fill in all required fields")
      return
    }

    const newProduct: Product = {
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      name: formData.name,
      price: formData.price,
      category: formData.category,
      rating: formData.rating || 4.0,
      amazon: formData.amazon || "",
      flipkart: formData.flipkart || "",
    }

    setProducts([...products, newProduct])
    setFormData({})
    setIsAddingProduct(false)
    alert("Product added successfully!")
  }

  const handleDeleteProduct = (id: number) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  const handleEditProduct = (product: Product) => {
    setEditingId(product.id)
    setFormData(product)
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setProducts(
        products.map((p) =>
          p.id === editingId
            ? {
                id: p.id,
                name: formData.name || p.name,
                price: formData.price || p.price,
                category: formData.category || p.category,
                rating: formData.rating || p.rating,
                amazon: formData.amazon || p.amazon,
                flipkart: formData.flipkart || p.flipkart,
              }
            : p,
        ),
      )
      setEditingId(null)
      setFormData({})
      alert("Product updated successfully!")
    }
  }

  return (
    <div className="space-y-6">
      {/* Add Product Button */}
      {!isAddingProduct && !editingId && (
        <Button
          onClick={() => setIsAddingProduct(true)}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/80"
        >
          <Plus size={18} /> Add New Product
        </Button>
      )}

      {/* Add/Edit Product Form */}
      {(isAddingProduct || editingId) && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>{editingId ? "Edit Product" : "Add New Product"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={editingId ? handleSaveEdit : handleAddProduct} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Product Name */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Product Name *</label>
                  <input
                    type="text"
                    value={formData.name || ""}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., Wireless Headphones"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Price *</label>
                  <input
                    type="text"
                    value={formData.price || ""}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., $45.99"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Category *</label>
                  <select
                    value={formData.category || ""}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select a category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Home & Garden">Home & Garden</option>
                    <option value="Sports & Outdoors">Sports & Outdoors</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Beauty & Personal Care">Beauty & Personal Care</option>
                    <option value="Kitchen Appliances">Kitchen Appliances</option>
                  </select>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Rating (0-5)</label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formData.rating || ""}
                    onChange={(e) => setFormData({ ...formData, rating: Number.parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Amazon Link */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Amazon Affiliate Link</label>
                  <input
                    type="url"
                    value={formData.amazon || ""}
                    onChange={(e) => setFormData({ ...formData, amazon: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="https://amazon.in/..."
                  />
                </div>

                {/* Flipkart Link */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Flipkart Affiliate Link</label>
                  <input
                    type="url"
                    value={formData.flipkart || ""}
                    onChange={(e) => setFormData({ ...formData, flipkart: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="https://www.flipkart.com/..."
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="px-6 py-2 rounded bg-primary text-primary-foreground font-medium hover:bg-primary/80 transition"
                >
                  {editingId ? "Save Changes" : "Add Product"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingProduct(false)
                    setEditingId(null)
                    setFormData({})
                  }}
                  className="px-6 py-2 rounded border border-border text-foreground hover:bg-card transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Products Table */}
      {!isAddingProduct && !editingId && (
        <Card className="bg-card border-border overflow-hidden">
          <CardHeader>
            <CardTitle>All Products ({products.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Product Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Price</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Rating</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id} className="border-b border-border hover:bg-background/50 transition">
                      <td className="py-3 px-4 text-foreground">{product.name}</td>
                      <td className="py-3 px-4 text-foreground/70">{product.category}</td>
                      <td className="py-3 px-4 text-primary font-semibold">{product.price}</td>
                      <td className="py-3 px-4 text-foreground">⭐ {product.rating}</td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleEditProduct(product)}
                            className="p-2 hover:bg-primary/10 rounded text-primary transition"
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 hover:bg-destructive/10 rounded text-destructive transition"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
