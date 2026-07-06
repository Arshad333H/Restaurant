'use client'

import { useEffect, useState } from 'react'
import { X, Minus, Plus, Flame, Trash2 } from 'lucide-react'
import { MenuItem } from '@/lib/menuData'

// ---- Internal shapes used by this component ----
interface RecipeIngredient {
  id: string
  name: string
}

interface ExtraOption {
  id: string
  name: string
  price: number
}

// Raw shapes we might receive from menuData.ts — kept loose since the
// actual MenuItem interface may or may not define these fields, and
// existing entries may use a plain string or an object without `id`.
type RawIngredient = string | { id?: string; name: string }
type RawExtra = { id?: string; name: string; price: number }

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

function normalizeIngredients(
  raw: RawIngredient[] | undefined
): RecipeIngredient[] | null {
  if (!raw || raw.length === 0) return null
  return raw.map((entry, index) => {
    if (typeof entry === 'string') {
      return { id: slugify(entry) || `ingredient-${index}`, name: entry }
    }
    return {
      id: entry.id ?? slugify(entry.name) ?? `ingredient-${index}`,
      name: entry.name,
    }
  })
}

function normalizeExtras(raw: RawExtra[] | undefined): ExtraOption[] | null {
  if (!raw || raw.length === 0) return null
  return raw.map((entry, index) => ({
    id: entry.id ?? slugify(entry.name) ?? `extra-${index}`,
    name: entry.name,
    price: entry.price,
  }))
}

type SpiceLevel = 'mild' | 'medium' | 'hot'

const FALLBACK_INGREDIENTS: RecipeIngredient[] = [
  { id: 'base', name: 'Bun / Base' },
  { id: 'protein', name: 'Signature Protein' },
  { id: 'lettuce', name: 'Lettuce' },
  { id: 'sauce', name: 'House Sauce' },
]

const FALLBACK_EXTRAS: ExtraOption[] = [
  { id: 'cheese', name: 'Melted Cheddar', price: 0.75 },
  { id: 'bacon', name: 'Smoked Bacon', price: 1.5 },
  { id: 'jalapeno', name: 'Pickled Jalapeños', price: 0.5 },
  { id: 'sauce-extra', name: 'Extra House Sauce', price: 0.4 },
]

const SPICE_LEVELS: { id: SpiceLevel; label: string; flames: number }[] = [
  { id: 'mild', label: 'Mild', flames: 1 },
  { id: 'medium', label: 'Medium', flames: 2 },
  { id: 'hot', label: 'Hot', flames: 3 },
]

interface ItemCustomizationModalProps {
  // Accepts the real MenuItem type as-is. If your menuData.ts already
  // defines `ingredients` and/or `extras` on items (in any reasonable
  // shape — string[] or object[], with or without `id`), they'll be
  // picked up automatically. Otherwise fallbacks are used.
  item: MenuItem
  isOpen: boolean
  onClose: () => void
  // Called when the customer taps "Add to Cart". Receives the fully
  // built line item — wire this up to your cart state (context, Zustand,
  // useState in a parent, etc). If omitted, Add to Cart just closes
  // the modal without doing anything, so wire it up before shipping.
  onAddToCart?: (cartItem: CartLineItem) => void
}

export interface CartLineItem {
  cartItemId: string
  menuItemId: string| any
  name: string
  basePrice: number
  quantity: number
  spiceLevel: SpiceLevel
  removedIngredients: string[]
  extras: { name: string; price: number; quantity: number }[]
  note: string
  unitPrice: number
  lineTotal: number
}

export default function ItemCustomizationModal({
  item,
  isOpen,
  onClose,
  onAddToCart,
}: ItemCustomizationModalProps) {
  // `item` may or may not declare these fields depending on your
  // MenuItem interface — read them defensively rather than assuming.
  const rawIngredients = (item as unknown as { ingredients?: RawIngredient[] })
    .ingredients
  const rawExtras = (item as unknown as { extras?: RawExtra[] }).extras

  const ingredients = normalizeIngredients(rawIngredients) ?? FALLBACK_INGREDIENTS
  const extras = normalizeExtras(rawExtras) ?? FALLBACK_EXTRAS
  const isSpicyItem = item.dietary?.includes('spicy')

  const [removed, setRemoved] = useState<Set<string>>(new Set())
  const [extraQty, setExtraQty] = useState<Record<string, number>>({})
  const [spice, setSpice] = useState<SpiceLevel>(isSpicyItem ? 'medium' : 'mild')
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')

  // Reset customization state whenever a different item is opened
  useEffect(() => {
    setRemoved(new Set())
    setExtraQty({})
    setSpice(isSpicyItem ? 'medium' : 'mild')
    setQty(1)
    setNote('')
  }, [item.id, isSpicyItem])

  if (!isOpen) return null

  const removeIngredient = (id: string) => {
    setRemoved((prev) => new Set(prev).add(id))
  }

  const restoreIngredient = (id: string) => {
    setRemoved((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  const changeExtra = (id: string, delta: number) => {
    setExtraQty((prev) => {
      const current = prev[id] ?? 0
      const value = Math.max(0, current + delta)
      return { ...prev, [id]: value }
    })
  }

  const extrasTotal = extras.reduce(
    (sum, e) => sum + (extraQty[e.id] ?? 0) * e.price,
    0
  )
  const unitPrice = item.price + extrasTotal
  const total = unitPrice * qty
  const activeExtras = extras.filter((e) => (extraQty[e.id] ?? 0) > 0)
  const keptIngredients = ingredients.filter((i) => !removed.has(i.id))
  const removedIngredients = ingredients.filter((i) => removed.has(i.id))

  const handleAddToCart = () => {
    const cartItem: CartLineItem = {
      cartItemId: `${item.id}-${Date.now()}`,
      menuItemId: item.id,
      name: item.name,
      basePrice: item.price,
      quantity: qty,
      spiceLevel: spice,
      removedIngredients: removedIngredients.map((i) => i.name),
      extras: activeExtras.map((e) => ({
        name: e.name,
        price: e.price,
        quantity: extraQty[e.id] ?? 0,
      })),
      note,
      unitPrice,
      lineTotal: total,
    }

    if (onAddToCart) {
      onAddToCart(cartItem)
    } else {
      console.warn(
        'ItemCustomizationModal: no onAddToCart handler was passed in — nothing was added to a cart.'
      )
    }

    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center sm:p-4 md:p-8">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative w-full h-full sm:h-auto sm:max-h-[90vh] max-w-4xl bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-200 sm:rounded-xs shadow-2xl shadow-black/40 overflow-hidden grid grid-cols-1 md:grid-cols-[1.4fr_1fr] border-0 sm:border border-stone-200 dark:border-stone-800">
        {/* LEFT: item details + customization */}
        <div className="overflow-y-auto flex-1 md:max-h-[90vh] pb-28 md:pb-0">
          <div className="relative h-40 sm:h-48 md:h-56 w-full bg-stone-100 dark:bg-stone-950 flex items-center justify-center text-7xl border-b border-stone-100 dark:border-stone-800">
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 left-4 z-10 w-9 h-9 rounded-full bg-stone-900/60 dark:bg-black/60 backdrop-blur text-white flex items-center justify-center hover:bg-stone-900/80 transition"
            >
              <X size={18} />
            </button>
            {item.image}
          </div>

          <div className="p-5 sm:p-6 md:p-8">
            <div className="flex items-center gap-2 text-red-800 dark:text-red-400 mb-2">
              {isSpicyItem && <Flame className="h-3.5 w-3.5" />}
              <span className="text-[10px] font-bold uppercase tracking-widest">
                {item.category}
              </span>
            </div>
            <h1
              className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold leading-tight mb-2 text-stone-950 dark:text-stone-50"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {item.name}
            </h1>
            <p className="text-stone-500 dark:text-stone-400 font-light text-sm mb-6 leading-relaxed">
              {item.description}
            </p>

            {/* Spice level */}
            <div className="mb-7">
              <h2 className="text-[10px] tracking-widest uppercase text-stone-400 dark:text-stone-500 font-bold mb-3">
                Heat Level
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {SPICE_LEVELS.map((level) => {
                  const active = spice === level.id
                  return (
                    <button
                      key={level.id}
                      onClick={() => setSpice(level.id)}
                      className={`rounded-xs border py-2.5 flex flex-col items-center gap-1 transition ${
                        active
                          ? 'border-red-800 dark:border-red-400 bg-red-50 dark:bg-red-950/30'
                          : 'border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                      }`}
                    >
                      <span className="flex gap-0.5">
                        {Array.from({ length: 3 }).map((_, i) => (
                          <Flame
                            key={i}
                            size={13}
                            className={
                              i < level.flames
                                ? active
                                  ? 'text-red-800 dark:text-red-400'
                                  : 'text-stone-400'
                                : 'text-stone-200 dark:text-stone-700'
                            }
                            fill={
                              i < level.flames
                                ? active
                                  ? 'currentColor'
                                  : '#a8a29e'
                                : 'none'
                            }
                          />
                        ))}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          active
                            ? 'text-red-800 dark:text-red-400'
                            : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {level.label}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Recipe editor — remove ingredients */}
            <div className="mb-7">
              <h2 className="text-[10px] tracking-widest uppercase text-stone-400 dark:text-stone-500 font-bold mb-3">
                Edit the Recipe
              </h2>
              <div className="rounded-xs border border-stone-200 dark:border-stone-800 overflow-hidden divide-y divide-stone-100 dark:divide-stone-800">
                {ingredients.map((ing) => {
                  const isRemoved = removed.has(ing.id)
                  return (
                    <div
                      key={ing.id}
                      className={`flex items-center justify-between px-4 py-3 transition ${
                        isRemoved
                          ? 'bg-stone-50 dark:bg-stone-950'
                          : 'bg-white dark:bg-stone-900'
                      }`}
                    >
                      <span
                        className={`text-sm ${
                          isRemoved
                            ? 'text-stone-400 dark:text-stone-600 line-through'
                            : 'text-stone-800 dark:text-stone-200'
                        }`}
                      >
                        {ing.name}
                      </span>
                      {isRemoved ? (
                        <button
                          onClick={() => restoreIngredient(ing.id)}
                          className="text-xs font-medium text-red-800 dark:text-red-400 border border-stone-200 dark:border-stone-700 rounded-full px-3 py-1 hover:border-red-800 dark:hover:border-red-400 transition"
                        >
                          Add back
                        </button>
                      ) : (
                        <button
                          onClick={() => removeIngredient(ing.id)}
                          aria-label={`Remove ${ing.name}`}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-stone-400 hover:text-red-800 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition"
                        >
                          <Trash2 size={15} />
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
              <p className="text-xs text-stone-400 dark:text-stone-600 mt-2">
                Remove anything you don&apos;t want — the kitchen builds it fresh.
              </p>
            </div>

            {/* Extras */}
            <div className="mb-7">
              <h2 className="text-[10px] tracking-widest uppercase text-stone-400 dark:text-stone-500 font-bold mb-3">
                Add Extras
              </h2>
              <div className="space-y-2">
                {extras.map((extra) => {
                  const count = extraQty[extra.id] ?? 0
                  return (
                    <div
                      key={extra.id}
                      className="flex items-center justify-between py-2 border-b border-stone-100 dark:border-stone-800 last:border-0"
                    >
                      <div>
                        <p className="text-sm font-medium text-stone-800 dark:text-stone-200">
                          {extra.name}
                        </p>
                        <p className="text-xs text-stone-400 dark:text-stone-500">
                          +${extra.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => changeExtra(extra.id, -1)}
                          disabled={count === 0}
                          className="w-7 h-7 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center disabled:opacity-30 hover:border-red-800 dark:hover:border-red-400 transition"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-4 text-center text-sm font-medium">
                          {count}
                        </span>
                        <button
                          onClick={() => changeExtra(extra.id, 1)}
                          className="w-7 h-7 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Note */}
            <div className="mb-2">
              <h2 className="text-[10px] tracking-widest uppercase text-stone-400 dark:text-stone-500 font-bold mb-3">
                Note for the kitchen
              </h2>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Optional, e.g. sauce on the side"
                className="w-full rounded-xs border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 px-3 py-2 text-sm text-stone-800 dark:text-stone-200 placeholder:text-stone-400 dark:placeholder:text-stone-600 focus:outline-none focus:border-red-800 dark:focus:border-red-400"
              />
            </div>
          </div>
        </div>

        {/* RIGHT: order ticket (desktop) */}
        <div className="hidden md:flex bg-stone-50 dark:bg-stone-950 p-6 md:p-7 flex-col justify-between relative border-l border-dashed border-stone-200 dark:border-stone-800 overflow-y-auto max-h-[90vh]">
          <div>
            <p className="text-[10px] tracking-widest uppercase text-stone-400 dark:text-stone-500 font-bold mb-1">
              Order Ticket
            </p>
            <h3
              className="font-serif text-xl mb-5 text-stone-950 dark:text-stone-50"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {item.name}
            </h3>

            <div className="font-mono text-[13px] space-y-1.5 mb-5">
              {keptIngredients.map((ing) => (
                <div
                  key={ing.id}
                  className="flex justify-between text-stone-600 dark:text-stone-400"
                >
                  <span>{ing.name}</span>
                </div>
              ))}
              {removedIngredients.map((ing) => (
                <div
                  key={ing.id}
                  className="flex justify-between text-red-800 dark:text-red-400"
                >
                  <span>NO {ing.name.toUpperCase()}</span>
                </div>
              ))}
              <div className="flex justify-between text-stone-600 dark:text-stone-400 pt-1">
                <span>Heat: {spice.toUpperCase()}</span>
              </div>
            </div>

            {activeExtras.length > 0 && (
              <div className="border-t border-dashed border-stone-200 dark:border-stone-800 pt-3 mb-5 font-mono text-[13px] space-y-1.5">
                {activeExtras.map((extra) => (
                  <div
                    key={extra.id}
                    className="flex justify-between text-stone-700 dark:text-stone-300"
                  >
                    <span>
                      {extraQty[extra.id]}x {extra.name}
                    </span>
                    <span>
                      ${(extra.price * (extraQty[extra.id] ?? 0)).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {note && (
              <div className="border-t border-dashed border-stone-200 dark:border-stone-800 pt-3 mb-5">
                <p className="text-[10px] uppercase tracking-widest text-stone-400 dark:text-stone-500 font-bold mb-1">
                  Note
                </p>
                <p className="text-sm italic text-stone-600 dark:text-stone-400">
                  &quot;{note}&quot;
                </p>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-dashed border-stone-200 dark:border-stone-800 pt-4">
              <span className="text-sm text-stone-500 dark:text-stone-400">
                Quantity
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
                >
                  <Minus size={12} />
                </button>
                <span className="w-4 text-center text-sm font-medium">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-7 h-7 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
                >
                  <Plus size={12} />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-sm text-stone-500 dark:text-stone-400 tracking-wide uppercase">
                Total
              </span>
              <span
                className="font-serif text-3xl text-stone-950 dark:text-stone-50"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600 transition text-white font-semibold py-3.5 rounded-xs tracking-wide"
            >
              Add to Cart — ${total.toFixed(2)}
            </button>
          </div>
        </div>

        {/* MOBILE sticky footer */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 p-4 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
            >
              <Minus size={13} />
            </button>
            <span className="w-4 text-center text-sm font-medium">{qty}</span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 rounded-full border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:border-red-800 dark:hover:border-red-400 transition"
            >
              <Plus size={13} />
            </button>
          </div>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600 transition text-white font-semibold py-3 rounded-xs tracking-wide text-sm"
          >
            Add to Cart — ${total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  )
}