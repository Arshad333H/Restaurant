// Admin Menu Item (extends customer MenuItem)
export interface AdminMenuItem {
  id: string
  name: string
  category: string
  description: string
  price: number
  image: string
  dietary: string[]
  availability: boolean
  defaultIngredients: string[]
  extras: Array<{
    name: string
    price: number
  }>
  createdAt: Date
  updatedAt: Date
}

// Ingredient/Add-on
export interface Ingredient {
  id: string
  name: string
  type: 'default' | 'addon'
  linkedMenuItems: string[] // Menu item IDs
  extraPrice: number
  inStock: boolean
  createdAt: Date
}

// Category
export interface MenuCategory {
  id: string
  name: string
  order: number
  createdAt: Date
}

// Offer/Promotion
export interface Offer {
  id: string
  title: string
  description: string
  discountType: 'percentage' | 'fixed'
  discountValue: number
  applicableItems: string[] // Menu item IDs
  startDate: Date
  endDate: Date
  active: boolean
  bannerImage?: string
  createdAt: Date
}

// Activity Log
export interface ActivityLog {
  id: string
  action: string
  description: string
  user: string
  timestamp: Date
  type: 'create' | 'update' | 'delete' | 'order'
}

// Dashboard Stats
export interface DashboardStats {
  totalMenuItems: number
  activeOffers: number
  ordersToday: number
  totalRevenue: number
}
