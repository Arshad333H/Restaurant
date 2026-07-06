'use client'

import { useMemo, useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import ItemCustomizationModal, {
  CartLineItem,
} from '@/components/ItemCustomizationModal'
import CartDrawer from '@/components/CartDrawer'
import { menuItems, categories, MenuItem } from '@/lib/menuData'
import {
  Flame,
  ChefHat,
  Check,
  Plus,
  Leaf,
  Search,
  UtensilsCrossed,
  ShoppingBag,
} from 'lucide-react'

type DietaryFilter = 'all' | 'spicy' | 'halal' | 'vegan'

const DIETARY_FILTERS: { id: DietaryFilter; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'spicy', label: 'Spicy' },
  { id: 'halal', label: 'Halal' },
  { id: 'vegan', label: 'Vegan' },
]

// Repeating ticket-tape line — ties the menu to the "Order Ticket" language
// used in the customization modal, without literally repeating a UI pattern.
const TICKER_ITEMS = [
  'FRESH DAILY',
  'HALAL CERTIFIED',
  'FIRE-FRIED TO ORDER',
  'NO SHORTCUTS',
  'MADE TO YOUR SPEC',
]

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState('Chicken')
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('all')
  const [query, setQuery] = useState('')
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [cart, setCart] = useState<CartLineItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const handleAddToCart = (cartItem: CartLineItem) => {
    setCart((prev) => [...prev, cartItem])
    setIsCartOpen(true)
  }

  const handleUpdateQuantity = (cartItemId: string, quantity: number) => {
    setCart((prev) =>
      prev.map((line) =>
        line.cartItemId === cartItemId
          ? { ...line, quantity, lineTotal: line.unitPrice * quantity }
          : line
      )
    )
  }

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((line) => line.cartItemId !== cartItemId))
  }

  const handleCheckout = () => {
    // Wire this up to your real checkout flow / payment step.
    console.log('Proceeding to checkout with', cart)
  }

  const categoryItems = menuItems.filter(
    (item) => item.category === selectedCategory
  )

  const filteredItems = useMemo(() => {
    return categoryItems.filter((item) => {
      const matchesDietary =
        dietaryFilter === 'all' || item.dietary?.includes(dietaryFilter)
      const matchesQuery =
        query.trim() === '' ||
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      return matchesDietary && matchesQuery
    })
  }, [categoryItems, dietaryFilter, query])

  const [featured, ...rest] = filteredItems

  const handleItemClick = (item: MenuItem) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  // An item is "simple" (no modal needed) when it defines no ingredients
  // and no extras in menuData.ts — nothing to customize.
  const hasCustomizationOptions = (item: MenuItem) => {
    const raw = item as unknown as {
      ingredients?: unknown[]
      extras?: unknown[]
    }
    return (
      (raw.ingredients && raw.ingredients.length > 0) ||
      (raw.extras && raw.extras.length > 0)
    )
  }

  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation() // don't also trigger the card's open-modal click
    const quickItem: CartLineItem = {
      cartItemId: `${item.id}-${Date.now()}`,
      menuItemId: item.id,
      name: item.name,
      basePrice: item.price,
      quantity: 1,
      spiceLevel: item.dietary?.includes('spicy') ? 'medium' : 'mild',
      removedIngredients: [],
      extras: [],
      note: '',
      unitPrice: item.price,
      lineTotal: item.price,
    }
    handleAddToCart(quickItem)
  }

  return (
    <main className="bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 min-h-screen antialiased transition-colors duration-200">
      <Navigation />

      {/* Floating cart trigger */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 z-30 flex items-center gap-2 bg-stone-950 dark:bg-stone-100 text-white dark:text-stone-950 px-5 py-3 rounded-full shadow-lg hover:scale-105 transition-transform"
      >
        <ShoppingBag className="h-4 w-4" />
        <span className="text-sm font-semibold">Cart</span>
        {cart.length > 0 && (
          <span className="bg-red-800 dark:bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cart.reduce((sum, i) => sum + i.quantity, 0)}
          </span>
        )}
      </button>

      {/* HERO */}
      <div className="relative h-[36vh] min-h-[300px] w-full flex items-center justify-center bg-stone-900 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1800"
          alt="Culinary background seasoning"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-25 blur-[1px] mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-50 dark:from-stone-950 via-stone-900/40 to-stone-900/70" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-4 pt-8">
          <div className="flex items-center justify-center gap-2 text-red-400">
            <ChefHat className="h-4 w-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Curated Offerings
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl text-white font-serif tracking-tight leading-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Fire Up Your Taste Buds
          </h1>
        </div>
      </div>

      {/* TICKER TAPE — signature strip */}
      <div className="bg-stone-950 border-y border-stone-800 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[scroll_28s_linear_infinite]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
            (text, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-3 px-6 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400"
              >
                {text}
                <span className="text-red-500">•</span>
              </span>
            )
          )}
        </div>
        <style>{`
          @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-33.333%); }
          }
        `}</style>
      </div>

      {/* CATEGORY + FILTER CONTROL BAR */}
      <nav className="sticky top-0 z-40 bg-white/90 dark:bg-stone-900/90 backdrop-blur-md border-b border-stone-200/60 dark:border-stone-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          {/* Categories */}
          <div className="flex items-center justify-start overflow-x-auto no-scrollbar gap-8">
            {categories.map((category) => {
              const isActive = selectedCategory === category
              const count = menuItems.filter(
                (i) => i.category === category
              ).length
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold whitespace-nowrap pb-2 transition-all relative ${
                    isActive
                      ? 'text-red-800 dark:text-red-400 font-bold'
                      : 'text-stone-400 hover:text-stone-600 dark:hover:text-stone-200'
                  }`}
                >
                  {category}
                  <span
                    className={`text-[9px] rounded-full px-1.5 py-0.5 ${
                      isActive
                        ? 'bg-red-800 text-white dark:bg-red-400 dark:text-stone-950'
                        : 'bg-stone-100 dark:bg-stone-800 text-stone-400'
                    }`}
                  >
                    {count}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-800 dark:bg-red-400 rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Search + dietary filters */}
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search this category…"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-xs border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-stone-700 dark:text-stone-200 placeholder:text-stone-400 focus:outline-none focus:border-red-800 dark:focus:border-red-400 transition"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {DIETARY_FILTERS.map((f) => {
                const active = dietaryFilter === f.id
                return (
                  <button
                    key={f.id}
                    onClick={() => setDietaryFilter(f.id)}
                    className={`whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border transition flex items-center gap-1 ${
                      active
                        ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-stone-900 dark:border-stone-100'
                        : 'border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-400'
                    }`}
                  >
                    {f.id === 'spicy' && <Flame className="h-3 w-3" />}
                    {f.id === 'vegan' && <Leaf className="h-3 w-3" />}
                    {f.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* FEATURED SPREAD — first matching item gets an editorial spotlight */}
        {featured && (
          <div
            onClick={() => handleItemClick(featured)}
            className="group w-full text-left mb-14 grid grid-cols-1 md:grid-cols-2 gap-0 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xs overflow-hidden shadow-xs hover:shadow-lg transition-shadow duration-300 cursor-pointer"
          >
            <div className="relative h-64 md:h-auto bg-stone-100 dark:bg-stone-950 flex items-center justify-center text-8xl overflow-hidden">
              <div className="group-hover:scale-110 transition-transform duration-500 ease-out">
                {featured.image}
              </div>
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-stone-950/90 text-white text-[9px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                <ChefHat className="h-3 w-3" />
                Today&apos;s Feature
              </div>
            </div>
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                {featured.dietary?.includes('spicy') && (
                  <span className="flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-red-800 dark:text-red-400 border border-red-800/30 dark:border-red-400/30 px-2 py-0.5 rounded-full">
                    <Flame className="h-2.5 w-2.5" /> Spicy
                  </span>
                )}
                {featured.dietary?.includes('halal') && (
                  <span className="text-[9px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 border border-amber-700/30 dark:border-amber-400/30 px-2 py-0.5 rounded-full">
                    Halal
                  </span>
                )}
              </div>
              <h2
                className="text-3xl md:text-4xl font-serif font-bold text-stone-950 dark:text-stone-50 mb-3 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {featured.name}
              </h2>
              <p className="text-stone-500 dark:text-stone-400 font-light text-sm leading-relaxed mb-6 max-w-md">
                {featured.description}
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-stone-100 dark:border-stone-800">
                <span
                  className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  ${featured.price.toFixed(2)}
                </span>
                {hasCustomizationOptions(featured) ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-red-800 dark:text-red-400 group-hover:translate-x-0.5 transition-transform">
                    Build Yours <Plus className="w-3 h-3" />
                  </span>
                ) : (
                  <button
                    onClick={(e) => handleQuickAdd(featured, e)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-white bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600 transition px-4 py-2 rounded-full"
                  >
                    Add to Cart <Plus className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* GRID — remaining items */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((item) => (
              <div
                key={item.id}
                onClick={() => handleItemClick(item)}
                className="group bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-900 rounded-xs overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div className="w-full h-48 bg-stone-100 dark:bg-stone-950 flex items-center justify-center text-6xl relative overflow-hidden select-none border-b border-stone-100 dark:border-stone-950">
                  <div className="group-hover:scale-110 transition-transform duration-500 ease-out z-10">
                    {item.image}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-50/40 dark:from-stone-950/20 to-transparent mix-blend-multiply" />

                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 z-20">
                    {item.dietary?.includes('spicy') && (
                      <span className="bg-red-950/90 dark:bg-red-900/90 backdrop-blur-xs text-red-400 border border-red-800/30 text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-xs flex items-center gap-1">
                        <Flame className="h-2.5 w-2.5 text-red-500" />
                        SPICY
                      </span>
                    )}
                    {item.dietary?.includes('halal') && (
                      <span className="bg-amber-950/90 dark:bg-stone-900/90 backdrop-blur-xs text-amber-400 border border-amber-800/20 text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-xs">
                        HALAL
                      </span>
                    )}
                    {item.dietary?.includes('vegan') && (
                      <span className="bg-emerald-950/90 dark:bg-emerald-900/90 backdrop-blur-xs text-emerald-400 border border-emerald-800/20 text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-xs flex items-center gap-1">
                        <Check className="h-2.5 w-2.5" />
                        VEGAN
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-[10px] font-bold uppercase tracking-widest border border-white/60 rounded-full px-4 py-1.5">
                      {hasCustomizationOptions(item)
                        ? 'Tap to Customize'
                        : 'Tap for Details'}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <h3
                      className="text-lg font-serif font-bold text-stone-950 dark:text-stone-50 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors"
                      style={{ fontFamily: 'Playfair Display, serif' }}
                    >
                      {item.name}
                    </h3>
                    <p className="text-stone-500 dark:text-stone-400 font-light text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                    <span className="font-serif text-lg font-bold text-stone-900 dark:text-stone-100">
                      ${item.price.toFixed(2)}
                    </span>
                    {hasCustomizationOptions(item) ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-red-800 dark:text-red-400 group-hover:translate-x-0.5 transition-transform">
                        Customize <Plus className="w-3 h-3 text-red-800 dark:text-red-400" />
                      </span>
                    ) : (
                      <button
                        onClick={(e) => handleQuickAdd(item, e)}
                        className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-white bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-600 transition px-3 py-1.5 rounded-full"
                      >
                        Add to Cart <Plus className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {filteredItems.length === 0 && (
          <div className="text-center py-24 bg-white dark:bg-stone-900/30 rounded-xs border border-dashed border-stone-200 dark:border-stone-800">
            <UtensilsCrossed className="h-6 w-6 mx-auto mb-3 text-stone-300 dark:text-stone-700" />
            <p className="font-light text-stone-400 text-sm">
              Nothing matches that search in this category. Try clearing a filter.
            </p>
          </div>
        )}
      </section>

      {selectedItem && (
        <ItemCustomizationModal
          item={selectedItem}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAddToCart={handleAddToCart}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      <Footer />
    </main>
  )
}