'use client'

import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { CartLineItem } from '@/components/ItemCustomizationModal'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
  items: CartLineItem[]
  onUpdateQuantity: (cartItemId: string, quantity: number) => void
  onRemoveItem: (cartItemId: string) => void
  onCheckout: () => void
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-full sm:w-[420px] h-full bg-white dark:bg-stone-900 border-l border-stone-200 dark:border-stone-800 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-red-800 dark:text-red-400" />
            <h2
              className="text-lg font-serif font-bold text-stone-950 dark:text-stone-50"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Your Order
            </h2>
            <span className="text-xs text-stone-400">({items.length})</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="w-8 h-8 rounded-full flex items-center justify-center text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="h-8 w-8 text-stone-200 dark:text-stone-700 mb-3" />
              <p className="text-sm text-stone-400">
                Your cart is empty. Add something from the menu.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="border-b border-stone-100 dark:border-stone-800 pb-5 last:border-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {item.name}
                      </p>
                      <div className="mt-1 space-y-0.5">
                        <p className="text-xs text-stone-400 capitalize">
                          Heat: {item.spiceLevel}
                        </p>
                        {item.removedIngredients.length > 0 && (
                          <p className="text-xs text-red-800 dark:text-red-400">
                            No {item.removedIngredients.join(', ')}
                          </p>
                        )}
                        {item.extras.map((extra) => (
                          <p
                            key={extra.name}
                            className="text-xs text-stone-500 dark:text-stone-400"
                          >
                            +{extra.quantity}x {extra.name}
                          </p>
                        ))}
                        {item.note && (
                          <p className="text-xs italic text-stone-400">
                            &quot;{item.note}&quot;
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                      className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-stone-400 hover:text-red-800 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.cartItemId,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                        className="w-7 h-7 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-4 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          onUpdateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer / totals */}
        {items.length > 0 && (
          <div className="border-t border-dashed border-stone-200 dark:border-stone-800 px-5 py-4 space-y-2">
            <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-stone-500 dark:text-stone-400">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-stone-950 dark:text-stone-50 pt-2 border-t border-stone-100 dark:border-stone-800">
              <span>Total</span>
              <span
                className="font-serif"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full mt-3 bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600 transition text-white font-semibold py-3.5 rounded-xs tracking-wide"
            >
              Checkout — ${total.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}