'use client'

import { createContext, useContext, useReducer, ReactNode } from 'react'

export interface CartItemCustomization {
  removedIngredients: string[]
  extras: { name: string; price: number }[]
  spiceLevel: 'mild' | 'medium' | 'hot'
  quantity: number
}

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  customization: CartItemCustomization
}

interface CartState {
  items: CartItem[]
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'UPDATE_ITEM'; payload: CartItem }
  | { type: 'CLEAR_CART' }

const CartContext = createContext<{
  state: CartState
  dispatch: React.Dispatch<CartAction>
} | null>(null)

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex(
        (item) => item.id === action.payload.id && 
        JSON.stringify(item.customization) === JSON.stringify(action.payload.customization)
      )
      
      if (existingIndex > -1) {
        const updatedItems = [...state.items]
        updatedItems[existingIndex].customization.quantity += action.payload.customization.quantity
        return { items: updatedItems }
      }
      
      return { items: [...state.items, action.payload] }
    }
    case 'REMOVE_ITEM':
      return { items: state.items.filter((item, index) => index !== action.payload) }
    case 'UPDATE_ITEM': {
      const updatedItems = [...state.items]
      const index = state.items.findIndex((item, i) => i === action.payload.id)
      if (index > -1) {
        updatedItems[index] = action.payload
      }
      return { items: updatedItems }
    }
    case 'CLEAR_CART':
      return { items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
