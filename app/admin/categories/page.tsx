'use client'

import { useState } from 'react'
import { useAdmin } from '@/context/AdminContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit2, Trash2, GripVertical } from 'lucide-react'

export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory, reorderCategories } = useAdmin()
  const [isAdding, setIsAdding] = useState(false)
  const [newCategoryName, setNewCategoryName] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      addCategory(newCategoryName)
      setNewCategoryName('')
      setIsAdding(false)
    }
  }

  const handleEditCategory = (id: string, name: string) => {
    updateCategory(id, name)
    setEditingId(null)
    setEditingName('')
  }

  const handleDeleteCategory = (id: string) => {
    if (confirm('Delete this category? Items will remain but lose their category.')) {
      deleteCategory(id)
    }
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Categories</h1>
          <p className="text-muted-foreground mt-1">Organize your menu by category</p>
        </div>
        <Button onClick={() => setIsAdding(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Category
        </Button>
      </div>

      {/* Categories List */}
      <div className="space-y-2">
        {categories.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground">No categories yet. Create your first one!</p>
          </Card>
        ) : (
          categories.map((category, idx) => (
            <Card
              key={category.id}
              className="p-4 flex items-center justify-between hover:bg-muted/50 transition"
            >
              <div className="flex items-center gap-4">
                <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab active:cursor-grabbing" />
                <div>
                  {editingId === category.id ? (
                    <input
                      type="text"
                      value={editingName}
                      onChange={e => setEditingName(e.target.value)}
                      onKeyPress={e => {
                        if (e.key === 'Enter') handleEditCategory(category.id, editingName)
                      }}
                      autoFocus
                      className="px-3 py-1 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  ) : (
                    <p className="font-medium text-foreground">{category.name}</p>
                  )}
                  <p className="text-xs text-muted-foreground">Position {idx + 1}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {editingId === category.id ? (
                  <>
                    <Button
                      size="sm"
                      onClick={() => handleEditCategory(category.id, editingName)}
                      variant="outline"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(category.id)
                        setEditingName(category.name)
                      }}
                      className="p-2 hover:bg-muted rounded transition"
                    >
                      <Edit2 className="h-4 w-4 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      className="p-2 hover:bg-muted rounded transition"
                    >
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </button>
                  </>
                )}
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Add New Category Form */}
      {isAdding && (
        <Card className="p-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newCategoryName}
              onChange={e => setNewCategoryName(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleAddCategory()}
              placeholder="Enter category name (e.g., Appetizers)"
              autoFocus
              className="flex-1 px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button onClick={handleAddCategory} size="sm">
              Add
            </Button>
            <Button
              onClick={() => {
                setIsAdding(false)
                setNewCategoryName('')
              }}
              variant="outline"
              size="sm"
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Info Box */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <p className="text-sm text-blue-900">
          💡 <strong>Tip:</strong> Drag categories to reorder them. The order will be reflected in the customer menu.
        </p>
      </Card>
    </div>
  )
}
