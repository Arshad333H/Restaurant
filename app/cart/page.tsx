'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, Zap } from 'lucide-react'

export default function CartPage() {
  const { state, dispatch } = useCart()
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup')

  const subtotal = state.items.reduce((sum, item) => {
    const itemTotal = (item.price + item.customization.extras.reduce((e, ex) => e + ex.price, 0)) * item.customization.quantity
    return sum + itemTotal
  }, 0)

  const tax = subtotal * 0.08
  const deliveryFee = deliveryType === 'delivery' ? 3.99 : 0
  const total = subtotal + tax + deliveryFee

  if (state.items.length === 0) {
    return (
      <main className="bg-background min-h-screen">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="text-7xl mb-8">🛒</div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 uppercase">
              Cart is Empty
            </h1>
            <p className="font-body text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Looks like you haven&apos;t added anything yet. Let&apos;s fix that! Browse our amazing menu of bold, delicious food.
            </p>
            <Link href="/menu">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-10 py-6 rounded-none uppercase tracking-wide button-pulse text-base">
                <ShoppingBag className="mr-2 h-5 w-5" />
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const handleUpdateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) {
      dispatch({ type: 'REMOVE_ITEM', payload: index })
      return
    }
    const updatedItem = { ...state.items[index] }
    updatedItem.customization.quantity = newQuantity
    dispatch({ type: 'UPDATE_ITEM', payload: updatedItem })
  }

  return (
    <main className="bg-background min-h-screen">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back button */}
        <Link href="/menu" className="flex items-center gap-2 text-primary hover:text-primary/80 font-body font-bold mb-10 uppercase tracking-wide">
          <ArrowLeft className="h-5 w-5" />
          Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-10">
              <ShoppingBag className="h-8 w-8 text-primary" />
              <h1 className="font-display text-4xl font-bold text-foreground uppercase">Your Cart</h1>
              <span className="bg-primary text-white font-bold px-3 py-1 rounded-none text-sm">
                {state.items.length} item{state.items.length !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="space-y-6">
              {state.items.map((item, index) => {
                const itemSubtotal = item.price + item.customization.extras.reduce((sum, ex) => sum + ex.price, 0)
                const itemTotal = itemSubtotal * item.customization.quantity

                return (
                  <div key={index} className="bg-white border-3 border-foreground overflow-hidden">
                    <div className="p-6 flex gap-6">
                      {/* Image */}
                      <div className="text-6xl flex-shrink-0">{item.image}</div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-xl font-bold text-foreground mb-3">
                          {item.name}
                        </h3>
                        
                        {/* Customization Details */}
                        <div className="text-sm text-muted-foreground font-body space-y-2 mb-4">
                          {item.customization.removedIngredients.length > 0 && (
                            <p className="line-clamp-1">
                              <span className="font-semibold">No:</span> {item.customization.removedIngredients.join(', ')}
                            </p>
                          )}
                          {item.customization.extras.length > 0 && (
                            <p className="line-clamp-1">
                              <span className="font-semibold">Extras:</span> {item.customization.extras.map(e => e.name).join(', ')}
                            </p>
                          )}
                          <p>
                            <span className="font-semibold">Spice:</span> {item.customization.spiceLevel === 'mild' ? '🟢' : item.customization.spiceLevel === 'medium' ? '🟡' : '🔴'} {item.customization.spiceLevel.charAt(0).toUpperCase() + item.customization.spiceLevel.slice(1)}
                          </p>
                        </div>

                        {/* Price */}
                        <p className="font-display text-2xl font-bold text-primary">
                          ${itemTotal.toFixed(2)}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-end justify-between gap-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-2 border-2 border-foreground rounded-none">
                          <button
                            onClick={() => handleUpdateQuantity(index, item.customization.quantity - 1)}
                            className="p-2 hover:bg-muted transition"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-8 text-center font-bold">{item.customization.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(index, item.customization.quantity + 1)}
                            className="p-2 hover:bg-muted transition"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: index })}
                          className="text-destructive hover:text-destructive hover:bg-destructive/10 rounded-none border border-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-foreground text-white p-8 border-4 border-foreground sticky top-20">
              <h2 className="font-display text-2xl font-bold mb-8 uppercase">Order Summary</h2>

              {/* Delivery Type */}
              <div className="mb-8 pb-8 border-b-2 border-white/30">
                <p className="font-body font-bold text-sm uppercase tracking-wide mb-4 text-white/80">
                  Delivery Type
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setDeliveryType('pickup')}
                    className={`flex-1 py-3 px-4 rounded-none font-body font-bold uppercase text-sm tracking-wide border-2 transition ${
                      deliveryType === 'pickup'
                        ? 'bg-secondary text-foreground border-secondary'
                        : 'border-white/30 text-white hover:border-white'
                    }`}
                  >
                    Pickup
                  </button>
                  <button
                    onClick={() => setDeliveryType('delivery')}
                    className={`flex-1 py-3 px-4 rounded-none font-body font-bold uppercase text-sm tracking-wide border-2 transition ${
                      deliveryType === 'delivery'
                        ? 'bg-secondary text-foreground border-secondary'
                        : 'border-white/30 text-white hover:border-white'
                    }`}
                  >
                    Delivery
                  </button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-8 pb-8 border-b-2 border-white/30 font-body">
                <div className="flex justify-between">
                  <span className="text-white/80">Subtotal:</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/80">Tax (8%):</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
                {deliveryType === 'delivery' && (
                  <div className="flex justify-between">
                    <span className="text-white/80">Delivery Fee:</span>
                    <span className="font-bold">${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
              </div>

              {/* Total */}
              <div className="bg-secondary text-foreground p-4 rounded-none border-2 border-secondary mb-8">
                <div className="flex justify-between items-center">
                  <span className="font-display text-xl font-bold uppercase">Total:</span>
                  <span className="font-display text-3xl font-bold">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Link href="/checkout" className="w-full block">
                <Button className="w-full bg-secondary hover:bg-secondary/90 text-foreground font-bold py-6 px-4 rounded-none uppercase tracking-wide button-pulse text-base">
                  <Zap className="mr-2 h-5 w-5" />
                  Proceed to Checkout
                </Button>
              </Link>

              {/* Continue Shopping Link */}
              <Link href="/menu" className="block text-center mt-4 text-white hover:text-secondary font-body font-semibold uppercase text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
