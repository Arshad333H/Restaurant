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
import { Badge } from '@/components/ui/badge'
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react'
import MenuItemForm from '@/components/admin/MenuItemForm'
import { AdminMenuItem } from '@/lib/admin/types'

export default function MenuManagement() {
  const { menuItems, updateMenuItem, deleteMenuItem } = useAdmin()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<AdminMenuItem | null>(null)

  const handleEdit = (item: AdminMenuItem) => {
    setSelectedItem(item)
    setIsFormOpen(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this menu item?')) {
      deleteMenuItem(id)
    }
  }

  const handleToggleAvailability = (id: string, current: boolean) => {
    updateMenuItem(id, { availability: !current })
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Menu Items</h1>
          <p className="text-muted-foreground mt-1">Manage your restaurant's menu items</p>
        </div>
        <Button
          onClick={() => {
            setSelectedItem(null)
            setIsFormOpen(true)
          }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Add New Item
        </Button>
      </div>

      {/* Items Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Dietary</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {menuItems.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    No menu items yet. Create your first item!
                  </TableCell>
                </TableRow>
              ) : (
                menuItems.map(item => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{item.image}</div>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{item.category}</TableCell>
                    <TableCell className="font-medium">${item.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className="flex gap-1 flex-wrap">
                        {item.dietary.map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {item.availability ? (
                        <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded font-medium">
                          Available
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded font-medium">
                          Unavailable
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleAvailability(item.id, item.availability)}
                          className="p-2 hover:bg-muted rounded transition"
                          title={item.availability ? 'Hide' : 'Show'}
                        >
                          {item.availability ? (
                            <Eye className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-muted-foreground" />
                          )}
                        </button>
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2 hover:bg-muted rounded transition"
                        >
                          <Edit2 className="h-4 w-4 text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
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
        <MenuItemForm
          item={selectedItem}
          onClose={() => {
            setIsFormOpen(false)
            setSelectedItem(null)
          }}
        />
      )}
    </div>
  )
}
