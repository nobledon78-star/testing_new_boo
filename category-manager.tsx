"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash2, Edit2, Plus } from "lucide-react"

interface Category {
  id: number
  name: string
  description: string
  icon: string
  productCount: number
}

const initialCategories: Category[] = [
  {
    id: 1,
    name: "Electronics",
    description: "Laptops, phones, and gadgets",
    icon: "📱",
    productCount: 245,
  },
  {
    id: 2,
    name: "Home & Garden",
    description: "Furniture and home decor",
    icon: "🏠",
    productCount: 189,
  },
]

export default function CategoryManager() {
  const [categories, setCategories] = useState<Category[]>(initialCategories)
  const [isAddingCategory, setIsAddingCategory] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState<Partial<Category>>({})

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.description || !formData.icon) {
      alert("Please fill in all required fields")
      return
    }

    const newCategory: Category = {
      id: Math.max(...categories.map((c) => c.id), 0) + 1,
      name: formData.name,
      description: formData.description,
      icon: formData.icon,
      productCount: 0,
    }

    setCategories([...categories, newCategory])
    setFormData({})
    setIsAddingCategory(false)
    alert("Category added successfully!")
  }

  const handleDeleteCategory = (id: number) => {
    if (confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter((c) => c.id !== id))
    }
  }

  const handleEditCategory = (category: Category) => {
    setEditingId(category.id)
    setFormData(category)
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingId) {
      setCategories(
        categories.map((c) =>
          c.id === editingId
            ? {
                id: c.id,
                name: formData.name || c.name,
                description: formData.description || c.description,
                icon: formData.icon || c.icon,
                productCount: c.productCount,
              }
            : c,
        ),
      )
      setEditingId(null)
      setFormData({})
      alert("Category updated successfully!")
    }
  }

  return (
    <div className="space-y-6">
      {/* Add Category Button */}
      {!isAddingCategory && !editingId && (
        <Button
          onClick={() => setIsAddingCategory(true)}
          className="gap-2 bg-primary text-primary-foreground hover:bg-primary/80"
        >
          <Plus size={18} /> Add New Category
        </Button>
      )}

      {/* Add/Edit Category Form */}
      {(isAddingCategory || editingId) && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>{editingId ? "Edit Category" : "Add New Category"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={editingId ? handleSaveEdit : handleAddCategory} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Category Name */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Category Name *</label>
                  <input
                    type="text"
                    value={formData.name || ""}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="e.g., Electronics"
                  />
                </div>

                {/* Category Icon */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Icon (Emoji) *</label>
                  <input
                    type="text"
                    value={formData.icon || ""}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    maxLength={2}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-2xl"
                    placeholder="📱"
                  />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">Description *</label>
                  <textarea
                    value={formData.description || ""}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 rounded border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    rows={3}
                    placeholder="e.g., Laptops, phones, and gadgets"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="px-6 py-2 rounded bg-primary text-primary-foreground font-medium hover:bg-primary/80 transition"
                >
                  {editingId ? "Save Changes" : "Add Category"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingCategory(false)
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

      {/* Categories Table */}
      {!isAddingCategory && !editingId && (
        <Card className="bg-card border-border overflow-hidden">
          <CardHeader>
            <CardTitle>All Categories ({categories.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Icon</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Category Name</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Description</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Products</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category.id} className="border-b border-border hover:bg-background/50 transition">
                      <td className="py-3 px-4 text-2xl">{category.icon}</td>
                      <td className="py-3 px-4 font-semibold text-foreground">{category.name}</td>
                      <td className="py-3 px-4 text-foreground/70">{category.description}</td>
                      <td className="py-3 px-4 text-center text-foreground">{category.productCount}</td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => handleEditCategory(category)}
                            className="p-2 hover:bg-primary/10 rounded text-primary transition"
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(category.id)}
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
