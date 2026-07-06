'use client'

import { useState } from 'react'
import { useAdmin } from '@/context/AdminContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Edit2, Trash2, Power, X } from 'lucide-react'
import { Offer } from '@/lib/admin/types'

export default function OffersPage() {
  const { offers, menuItems, addOffer, updateOffer, deleteOffer } = useAdmin()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    discountType: 'percentage' as 'percentage' | 'fixed',
    discountValue: 0,
    applicableItems: [] as string[],
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    active: true,
    bannerImage: '',
  })

  const handleOpenForm = (offer?: Offer) => {
    if (offer) {
      setSelectedOffer(offer)
      setFormData({
        title: offer.title,
        description: offer.description,
        discountType: offer.discountType,
        discountValue: offer.discountValue,
        applicableItems: offer.applicableItems,
        startDate: offer.startDate.toISOString().split('T')[0],
        endDate: offer.endDate.toISOString().split('T')[0],
        active: offer.active,
        bannerImage: offer.bannerImage || '',
      })
    } else {
      setSelectedOffer(null)
      setFormData({
        title: '',
        description: '',
        discountType: 'percentage',
        discountValue: 0,
        applicableItems: [],
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        active: true,
        bannerImage: '',
      })
    }
    setIsFormOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title.trim() || !formData.discountValue) {
      alert('Please fill in required fields')
      return
    }

    const offerData = {
      ...formData,
      discountValue: Number(formData.discountValue),
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
    }

    if (selectedOffer) {
      updateOffer(selectedOffer.id, offerData)
    } else {
      addOffer(offerData)
    }

    setIsFormOpen(false)
  }

  const toggleMenuItem = (menuItemId: string) => {
    setFormData(prev => ({
      ...prev,
      applicableItems: prev.applicableItems.includes(menuItemId)
        ? prev.applicableItems.filter(id => id !== menuItemId)
        : [...prev.applicableItems, menuItemId],
    }))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Offers & Promotions</h1>
          <p className="text-muted-foreground mt-1">Create and manage special offers</p>
        </div>
        <Button onClick={() => handleOpenForm()} className="gap-2">
          <Plus className="h-4 w-4" />
          New Offer
        </Button>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {offers.length === 0 ? (
          <Card className="col-span-full p-8 text-center">
            <p className="text-muted-foreground">No offers yet. Create your first promotion!</p>
          </Card>
        ) : (
          offers.map(offer => (
            <Card key={offer.id} className="p-4 space-y-4 flex flex-col">
              {/* Header */}
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-foreground text-lg">{offer.title}</h3>
                  <Badge variant={offer.active ? 'default' : 'secondary'}>
                    {offer.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{offer.description}</p>
              </div>

              {/* Discount Badge */}
              <div className="bg-primary/10 border border-primary rounded p-3 text-center">
                <p className="text-2xl font-bold text-primary">
                  {offer.discountType === 'percentage'
                    ? `${offer.discountValue}%`
                    : `$${offer.discountValue.toFixed(2)}`}
                  {' '}
                  <span className="text-sm text-muted-foreground font-normal">
                    {offer.discountType === 'percentage' ? 'OFF' : 'DISCOUNT'}
                  </span>
                </p>
              </div>

              {/* Dates */}
              <div className="text-xs text-muted-foreground space-y-1">
                <p>
                  <strong>Start:</strong> {offer.startDate.toLocaleDateString()}
                </p>
                <p>
                  <strong>End:</strong> {offer.endDate.toLocaleDateString()}
                </p>
              </div>

              {/* Items Count */}
              {offer.applicableItems.length > 0 && (
                <p className="text-xs text-muted-foreground">
                  Applies to {offer.applicableItems.length} item(s)
                </p>
              )}

              {/* Actions */}
              <div className="flex gap-2 mt-auto pt-4 border-t border-border">
                <button
                  onClick={() => updateOffer(offer.id, { active: !offer.active })}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm bg-muted hover:bg-muted/80 rounded transition"
                >
                  <Power className="h-4 w-4" />
                  {offer.active ? 'Disable' : 'Enable'}
                </button>
                <button
                  onClick={() => handleOpenForm(offer)}
                  className="p-2 hover:bg-muted rounded transition"
                >
                  <Edit2 className="h-4 w-4 text-blue-600" />
                </button>
                <button
                  onClick={() => {
                    if (confirm('Delete this offer?')) {
                      deleteOffer(offer.id)
                    }
                  }}
                  className="p-2 hover:bg-muted rounded transition"
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </button>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full max-h-[95vh] overflow-y-auto">
            <div className="sticky top-0 bg-background border-b border-border p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">
                {selectedOffer ? 'Edit Offer' : 'Create New Offer'}
              </h2>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-2 hover:bg-muted rounded transition"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Offer Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="e.g., Launch Special"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Tell customers about this offer"
                  rows={2}
                />
              </div>

              {/* Discount */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Discount Type *
                  </label>
                  <select
                    value={formData.discountType}
                    onChange={e => setFormData(prev => ({ ...prev, discountType: e.target.value as 'percentage' | 'fixed' }))}
                    className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount ($)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Value *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.discountValue}
                    onChange={e => setFormData(prev => ({ ...prev, discountValue: Number(e.target.value) }))}
                    className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder={formData.discountType === 'percentage' ? '20' : '5.00'}
                  />
                </div>

                <div></div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={e => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                    className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={e => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                    className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              {/* Active Toggle */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.active}
                    onChange={e => setFormData(prev => ({ ...prev, active: e.target.checked }))}
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="text-sm font-medium">Offer is Active</span>
                </label>
              </div>

              {/* Applicable Items */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Apply to Menu Items
                </label>
                <div className="space-y-2 max-h-48 overflow-y-auto border border-border rounded p-3">
                  {menuItems.map(item => (
                    <label key={item.id} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.applicableItems.includes(item.id)}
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
                  {selectedOffer ? 'Update' : 'Create'} Offer
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  )
}
