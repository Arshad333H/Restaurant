'use client'

import { useState } from 'react'
import { useAdmin } from '@/context/AdminContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react'
import { Ingredient } from '@/lib/admin/types'

export default function IngredientsPage() {
  const { ingredients, menuItems, addIngredient, updateIngredient, deleteIngredient } = useAdmin()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    type: 'addon' as 'default' | 'addon',
    linkedMenuItems: [] as string[],
    extraPrice: 0,
    inStock: true,
  })

  const handleOpenForm = (ingredient?: Ingredient) => {
    if (ingredient) {
      setSelectedIngredient(ingredient)
      setFormData({
        name: ingredient.name,
        type: ingredient.type,
        linkedMenuItems: ingredient.linkedMenuItems,
        extraPrice: ingredient.extraPrice,
        inStock: ingredient.inStock,
      })
    } else {
      setSelectedIngredient(null)
      setFormData({
        name: '',
        type: 'addon',
        linkedMenuItems: [],
        extraPrice: 0,
        inStock: true,
      })
    }
    setIsFormOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      alert('Please enter ingredient name')
      return
    }

    if (selectedIngredient) {
      updateIngredient(selectedIngredient.id, {
        ...formData,
        extraPrice: Number(formData.extraPrice),
      })
    } else {
      addIngredient({
        ...formData,
        extraPrice: Number(formData.extraPrice),
      })
    }

    setIsFormOpen(false)
  }

  const toggleMenuItem = (menuItemId: string) => {
    setFormData(prev => ({
      ...prev,
      linkedMenuItems: prev.linkedMenuItems.includes(menuItemId)
        ? prev.linkedMenuItems.filter(id => id !== menuItemId)
        : [...prev.linkedMenuItems, menuItemId],
    }))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ingredients & Add-ons</h1>
          <p className="text-muted-foreground mt-1">Manage ingredient inventory and pricing</p>
        </div>
        <Button onClick={() => handleOpenForm()} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Ingredient
        </Button>
      </div>

      {/* Ingredients Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Extra Price</TableHead>
                <TableHead>Linked Items</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ingredients.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No ingredients yet. Add your first one!
                  </TableCell>
                </TableRow>
              ) : (
                ingredients.map(ing => (
                  <TableRow key={ing.id}>
                    <TableCell className="font-medium">{ing.name}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          ing.type === 'default'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {ing.type === 'default' ? 'Default' : 'Add-on'}
                      </span>
                    </TableCell>
                    <TableCell>
                      {ing.type === 'addon' ? `$${ing.extraPrice.toFixed(2)}` : '—'}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {ing.linkedMenuItems.length > 0 ? (
                          <span className="text-muted-foreground">
                            {ing.linkedMenuItems.length} item(s)
                          </span>
                        ) : (
                          <span className="text-muted-foreground italic">None linked</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {ing.inStock ? (
                        <div className="flex items-center gap-1 text-green-600">
                          <Check className="h-4 w-4" />
                          <span className="text-sm">In Stock</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-red-600">
                          <X className="h-4 w-4" />
                          <span className="text-sm">Out of Stock</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenForm(ing)}
                          className="p-2 hover:bg-muted rounded transition"
                        >
                          <Edit2 className="h-4 w-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Delete this ingredient?')) {
                              deleteIngredient(ing.id)
                            }
                          }}
                          className="p-2 hover:bg-muted rounded transition"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[95vh] overflow-y-auto">
            <div className="sticky top-0 bg-background border-b border-border p-6">
              <h2 className="text-2xl font-bold text-foreground">
                {selectedIngredient ? 'Edit Ingredient' : 'Add New Ingredient'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Ingredient Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="e.g., Extra Hot Sauce"
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Type *
                </label>
                <select
                  value={formData.type}
                  onChange={e => setFormData(prev => ({ ...prev, type: e.target.value as 'default' | 'addon' }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="default">Default (included)</option>
                  <option value="addon">Add-on (extra cost)</option>
                </select>
              </div>

              {/* Extra Price */}
              {formData.type === 'addon' && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Extra Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.extraPrice}
                    onChange={e => setFormData(prev => ({ ...prev, extraPrice: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="0.99"
                  />
                </div>
              )}

              {/* Stock Status */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={e => setFormData(prev => ({ ...prev, inStock: e.target.checked }))}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm font-medium">In Stock</span>
                </label>
              </div>

              {/* Linked Items */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Link to Menu Items
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {menuItems.map(item => (
                    <label key={item.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.linkedMenuItems.includes(item.id)}
                        onChange={() => toggleMenuItem(item.id)}
                        className="w-4 h-4 rounded border-border"
                      />
                      <span className="text-sm">
                        {item.image} {item.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-6 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsFormOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1">
                  {selectedIngredient ? 'Update' : 'Add'} Ingredient
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}
