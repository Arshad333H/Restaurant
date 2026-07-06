'use client'

import { useState } from 'react'
import { useAdmin } from '@/context/AdminContext'
import { AdminMenuItem } from '@/lib/admin/types'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'

interface MenuItemFormProps {
  item: AdminMenuItem | null
  onClose: () => void
}

const CATEGORIES = ['Chicken', 'Burgers', 'Rice Plates', 'Sides', 'Drinks', 'Desserts']
const DIETARY_TAGS = ['spicy', 'halal', 'vegan', 'vegetarian']

export default function MenuItemForm({ item, onClose }: MenuItemFormProps) {
  const { addMenuItem, updateMenuItem } = useAdmin()

  const [formData, setFormData] = useState({
    name: item?.name || '',
    category: item?.category || 'Chicken',
    description: item?.description || '',
    price: item?.price || 0,
    image: item?.image || '🍗',
    dietary: item?.dietary || [],
    availability: item?.availability !== false,
    defaultIngredients: item?.defaultIngredients || [],
    extras: item?.extras || [],
  })

  const [newIngredient, setNewIngredient] = useState('')
  const [newExtraName, setNewExtraName] = useState('')
  const [newExtraPrice, setNewExtraPrice] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.category) {
      alert('Please fill in required fields')
      return
    }

    if (item) {
      updateMenuItem(item.id, {
        ...formData,
        price: Number(formData.price),
        updatedAt: new Date(),
      })
    } else {
      addMenuItem({
        ...formData,
        price: Number(formData.price),
      })
    }

    onClose()
  }

  const toggleDietary = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      dietary: prev.dietary.includes(tag)
        ? prev.dietary.filter(t => t !== tag)
        : [...prev.dietary, tag],
    }))
  }

  const addIngredient = () => {
    if (newIngredient.trim()) {
      setFormData(prev => ({
        ...prev,
        defaultIngredients: [...prev.defaultIngredients, newIngredient],
      }))
      setNewIngredient('')
    }
  }

  const removeIngredient = (ingredient: string) => {
    setFormData(prev => ({
      ...prev,
      defaultIngredients: prev.defaultIngredients.filter(i => i !== ingredient),
    }))
  }

  const addExtra = () => {
    if (newExtraName.trim() && newExtraPrice) {
      setFormData(prev => ({
        ...prev,
        extras: [...prev.extras, { name: newExtraName, price: Number(newExtraPrice) }],
      }))
      setNewExtraName('')
      setNewExtraPrice('')
    }
  }

  const removeExtra = (name: string) => {
    setFormData(prev => ({
      ...prev,
      extras: prev.extras.filter(e => e.name !== name),
    }))
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-background border border-border rounded-lg max-w-2xl w-full max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-foreground">
            {item ? 'Edit Menu Item' : 'Add New Menu Item'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded transition"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Basic Information</h3>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Item Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="e.g., Flame Spicy Chicken Box"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={e => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={e => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="12.99"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                placeholder="Item description"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Image Emoji
              </label>
              <input
                type="text"
                maxLength={2}
                value={formData.image}
                onChange={e => setFormData(prev => ({ ...prev, image: e.target.value }))}
                className="w-full px-3 py-2 text-2xl text-center border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {/* Dietary Tags */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Dietary Tags</h3>
            <div className="flex flex-wrap gap-3">
              {DIETARY_TAGS.map(tag => (
                <label key={tag} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.dietary.includes(tag)}
                    onChange={() => toggleDietary(tag)}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm capitalize">{tag}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Default Ingredients */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Default Ingredients</h3>
            <div className="space-y-2">
              {formData.defaultIngredients.map((ing, idx) => (
                <div key={idx} className="flex items-center justify-between bg-muted p-3 rounded">
                  <span>{ing}</span>
                  <button
                    type="button"
                    onClick={() => removeIngredient(ing)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newIngredient}
                onChange={e => setNewIngredient(e.target.value)}
                placeholder="Add ingredient"
                className="flex-1 px-3 py-2 border border-border rounded text-sm"
                onKeyPress={e => e.key === 'Enter' && addIngredient()}
              />
              <Button type="button" onClick={addIngredient} size="sm">
                Add
              </Button>
            </div>
          </div>

          {/* Extras */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Add-on Options</h3>
            <div className="space-y-2">
              {formData.extras.map((extra, idx) => (
                <div key={idx} className="flex items-center justify-between bg-muted p-3 rounded">
                  <span>
                    {extra.name} <span className="text-muted-foreground">+${extra.price.toFixed(2)}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => removeExtra(extra.name)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newExtraName}
                onChange={e => setNewExtraName(e.target.value)}
                placeholder="Extra name"
                className="flex-1 px-3 py-2 border border-border rounded text-sm"
              />
              <input
                type="number"
                step="0.01"
                value={newExtraPrice}
                onChange={e => setNewExtraPrice(e.target.value)}
                placeholder="Price"
                className="w-24 px-3 py-2 border border-border rounded text-sm"
              />
              <Button type="button" onClick={addExtra} size="sm">
                Add
              </Button>
            </div>
          </div>

          {/* Availability */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.availability}
                onChange={e => setFormData(prev => ({ ...prev, availability: e.target.checked }))}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm font-medium">Available</span>
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6 border-t border-border">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              {item ? 'Update Item' : 'Add Item'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
