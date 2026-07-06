'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { AdminMenuItem, Ingredient, MenuCategory, Offer, ActivityLog, DashboardStats } from '@/lib/admin/types'

// Initial mock data
const INITIAL_MENU_ITEMS: AdminMenuItem[] = [
  {
    id: '1',
    name: 'Flame Spicy Chicken Box',
    category: 'Chicken',
    description: 'Golden crispy chicken with signature fire spice blend',
    price: 12.99,
    image: '🍗',
    dietary: ['spicy', 'halal'],
    availability: true,
    defaultIngredients: ['Chicken', 'Spice Mix', 'Oil'],
    extras: [{ name: 'Extra Sauce', price: 0.99 }],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

const INITIAL_CATEGORIES: MenuCategory[] = [
  { id: '1', name: 'Chicken', order: 1, createdAt: new Date() },
  { id: '2', name: 'Burgers', order: 2, createdAt: new Date() },
  { id: '3', name: 'Rice Plates', order: 3, createdAt: new Date() },
  { id: '4', name: 'Sides', order: 4, createdAt: new Date() },
]

const INITIAL_INGREDIENTS: Ingredient[] = [
  {
    id: '1',
    name: 'Chicken Breast',
    type: 'default',
    linkedMenuItems: ['1', '2'],
    extraPrice: 0,
    inStock: true,
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'Extra Sauce',
    type: 'addon',
    linkedMenuItems: ['1'],
    extraPrice: 0.99,
    inStock: true,
    createdAt: new Date(),
  },
]

const INITIAL_OFFERS: Offer[] = [
  {
    id: '1',
    title: 'Launch Special',
    description: '20% off all chicken items',
    discountType: 'percentage',
    discountValue: 20,
    applicableItems: ['1'],
    startDate: new Date(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    active: true,
    createdAt: new Date(),
  },
]

const INITIAL_ACTIVITY: ActivityLog[] = [
  {
    id: '1',
    action: 'Menu Item Created',
    description: 'Added "Flame Spicy Chicken Box"',
    user: 'Admin User',
    timestamp: new Date(),
    type: 'create',
  },
  {
    id: '2',
    action: 'Order Placed',
    description: 'Order #1001 completed',
    user: 'Customer',
    timestamp: new Date(Date.now() - 60000),
    type: 'order',
  },
]

interface AdminContextType {
  // Menu Items
  menuItems: AdminMenuItem[]
  addMenuItem: (item: Omit<AdminMenuItem, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateMenuItem: (id: string, item: Partial<AdminMenuItem>) => void
  deleteMenuItem: (id: string) => void

  // Categories
  categories: MenuCategory[]
  addCategory: (name: string) => void
  updateCategory: (id: string, name: string) => void
  deleteCategory: (id: string) => void
  reorderCategories: (newOrder: MenuCategory[]) => void

  // Ingredients
  ingredients: Ingredient[]
  addIngredient: (item: Omit<Ingredient, 'id' | 'createdAt'>) => void
  updateIngredient: (id: string, item: Partial<Ingredient>) => void
  deleteIngredient: (id: string) => void

  // Offers
  offers: Offer[]
  addOffer: (offer: Omit<Offer, 'id' | 'createdAt'>) => void
  updateOffer: (id: string, offer: Partial<Offer>) => void
  deleteOffer: (id: string) => void

  // Activity
  activityLog: ActivityLog[]
  addActivity: (activity: Omit<ActivityLog, 'id'>) => void

  // Stats
  stats: DashboardStats
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [menuItems, setMenuItems] = useState<AdminMenuItem[]>(INITIAL_MENU_ITEMS)
  const [categories, setCategories] = useState<MenuCategory[]>(INITIAL_CATEGORIES)
  const [ingredients, setIngredients] = useState<Ingredient[]>(INITIAL_INGREDIENTS)
  const [offers, setOffers] = useState<Offer[]>(INITIAL_OFFERS)
  const [activityLog, setActivityLog] = useState<ActivityLog[]>(INITIAL_ACTIVITY)

  // Menu Items
  const addMenuItem = useCallback((item: Omit<AdminMenuItem, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newItem: AdminMenuItem = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setMenuItems(prev => [...prev, newItem])
    addActivity({
      action: 'Menu Item Created',
      description: `Added "${item.name}"`,
      user: 'Admin',
      timestamp: new Date(),
      type: 'create',
    })
  }, [])

  const updateMenuItem = useCallback((id: string, item: Partial<AdminMenuItem>) => {
    setMenuItems(prev =>
      prev.map(m => (m.id === id ? { ...m, ...item, updatedAt: new Date() } : m))
    )
  }, [])

  const deleteMenuItem = useCallback((id: string) => {
    setMenuItems(prev => prev.filter(m => m.id !== id))
  }, [])

  // Categories
  const addCategory = useCallback((name: string) => {
    const newCategory: MenuCategory = {
      id: Date.now().toString(),
      name,
      order: Math.max(...categories.map(c => c.order), 0) + 1,
      createdAt: new Date(),
    }
    setCategories(prev => [...prev, newCategory])
  }, [categories])

  const updateCategory = useCallback((id: string, name: string) => {
    setCategories(prev => prev.map(c => (c.id === id ? { ...c, name } : c)))
  }, [])

  const deleteCategory = useCallback((id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id))
  }, [])

  const reorderCategories = useCallback((newOrder: MenuCategory[]) => {
    setCategories(newOrder)
  }, [])

  // Ingredients
  const addIngredient = useCallback((item: Omit<Ingredient, 'id' | 'createdAt'>) => {
    const newIngredient: Ingredient = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setIngredients(prev => [...prev, newIngredient])
  }, [])

  const updateIngredient = useCallback((id: string, item: Partial<Ingredient>) => {
    setIngredients(prev => prev.map(i => (i.id === id ? { ...i, ...item } : i)))
  }, [])

  const deleteIngredient = useCallback((id: string) => {
    setIngredients(prev => prev.filter(i => i.id !== id))
  }, [])

  // Offers
  const addOffer = useCallback((offer: Omit<Offer, 'id' | 'createdAt'>) => {
    const newOffer: Offer = {
      ...offer,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setOffers(prev => [...prev, newOffer])
  }, [])

  const updateOffer = useCallback((id: string, offer: Partial<Offer>) => {
    setOffers(prev => prev.map(o => (o.id === id ? { ...o, ...offer } : o)))
  }, [])

  const deleteOffer = useCallback((id: string) => {
    setOffers(prev => prev.filter(o => o.id !== id))
  }, [])

  // Activity
  const addActivity = useCallback((activity: Omit<ActivityLog, 'id'>) => {
    const newActivity: ActivityLog = {
      ...activity,
      id: Date.now().toString(),
    }
    setActivityLog(prev => [newActivity, ...prev].slice(0, 50)) // Keep last 50
  }, [])

  // Stats
  const stats: DashboardStats = {
    totalMenuItems: menuItems.length,
    activeOffers: offers.filter(o => o.active).length,
    ordersToday: 24,
    totalRevenue: 1240.5,
  }

  return (
    <AdminContext.Provider
      value={{
        menuItems,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        reorderCategories,
        ingredients,
        addIngredient,
        updateIngredient,
        deleteIngredient,
        offers,
        addOffer,
        updateOffer,
        deleteOffer,
        activityLog,
        addActivity,
        stats,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}
