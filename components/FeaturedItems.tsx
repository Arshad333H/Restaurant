'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowUpRight, ShoppingBag, ChevronRight, Sparkles } from 'lucide-react'

interface FoodItem {
  id: number
  name: string
  price: string
  imagePath: string
  description: string
  tag: string
  subtitle: string
  bgGradient: string
}

const featuredItems: FoodItem[] = [
  {
    id: 1,
    name: 'Flame Spicy Chicken Box',
    price: '$12.99',
    imagePath: '/Flame_Spicy_Chicken_Box.jpg',
    description: 'Golden crispy poultry infused with our proprietary, slow-matured fire spice blends.',
    tag: 'Signature Crisp',
    subtitle: 'The Proprietary Standard',
    bgGradient: 'from-orange-600/10 via-zinc-950 to-zinc-950',
  },
  {
    id: 2,
    name: 'Halal Shawarma Wrap',
    price: '$11.99',
    imagePath: '/halal_shawarma.jpg',
    description: 'Premium thinly sliced marinated protein packed cleanly with house garlic emulation.',
    tag: 'Artisan Wrap',
    subtitle: 'Traditional Street Craft',
    bgGradient: 'from-amber-600/10 via-zinc-950 to-zinc-950',
  },
  {
    id: 3,
    name: 'The Ultimate Combo',
    price: '$18.99',
    imagePath: '/The_Ultimate_Combo.png',
    description: 'A structural assembly of crispy chicken halves, seasoned rice, signature sides, and elixirs.',
    tag: 'House Feast',
    subtitle: 'The Complete Assembly',
    bgGradient: 'from-red-600/10 via-zinc-950 to-zinc-950',
  },
  {
    id: 4,
    name: 'Garlic & Herb Deluxe',
    price: '$13.99',
    imagePath: '/Garlic_&_Herb_Deluxe.png',
    description: 'Succulent slow-marinated herb chicken crisp-fried to juicy perfection.',
    tag: 'New Curated Run',
    subtitle: 'Aromatic Infusions',
    bgGradient: 'from-emerald-600/10 via-zinc-950 to-zinc-950',
  },
]

export default function FeaturedItems() {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const currentItem = featuredItems[activeIndex]

  return (
    <section id="featured" className="relative py-28 md:py-36 bg-zinc-950 text-zinc-100 overflow-hidden border-t border-zinc-900 select-none">
      
      {/* --- Dynamic Background Ambient Environment --- */}
      <div className={`absolute inset-0 bg-gradient-to-br ${currentItem.bgGradient} transition-all duration-1000 ease-in-out pointer-events-none`} />
      
      {/* Decorative Top Subline Grid Line */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.01),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Header Space --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-zinc-500">
              <Sparkles className="h-3 w-3" />
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase">House Selection</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-extralight tracking-tight text-white leading-none">
              The Finest <span className="font-serif italic font-normal text-zinc-400">Compositions.</span>
            </h2>
          </div>
          
          {/* Timeline Deck Control Sliders */}
          <div className="flex items-center gap-2 bg-zinc-900/40 backdrop-blur-md p-1.5 rounded-full border border-zinc-900/60 self-start md:self-auto">
            {featuredItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 text-xs font-mono transition-all duration-500 rounded-full ${
                  idx === activeIndex 
                    ? 'bg-white text-zinc-950 font-bold shadow-xl' 
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* --- Main Immersive Theater Viewport --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[480px]">
          
          {/* Left Block: Full-Scale Micro Typography Content */}
          <div className="lg:col-span-6 space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="text-xs font-mono text-orange-500 tracking-widest uppercase block animate-pulse">
                // {currentItem.tag}
              </span>
              <p className="text-sm font-medium tracking-wide text-zinc-500 uppercase">
                {currentItem.subtitle}
              </p>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none uppercase">
                {currentItem.name}
              </h3>
              <p className="text-zinc-400 text-sm sm:text-lg font-light leading-relaxed max-w-xl transition-all duration-500">
                {currentItem.description}
              </p>
            </div>

            {/* Split Price / Transaction Trigger */}
            <div className="flex items-center gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Value Assessment</span>
                <span className="text-3xl font-light font-mono text-white">{currentItem.price}</span>
              </div>

              <Button 
                size="lg"
                className="bg-white hover:bg-zinc-200 text-zinc-950 rounded-xl px-6 py-6 font-semibold transition-all duration-300 shadow-xl group"
                asChild
              >
                <Link href="/menu">
                  Acquire Item
                  <ShoppingBag className="ml-2 h-4 w-4 transition-transform group-hover:scale-110" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Block: Massive Dimensional Visual Framing Core */}
          <div className="lg:col-span-6 flex items-center justify-center order-1 lg:order-2">
            <div className="relative w-full max-w-[420px] aspect-square rounded-full border border-zinc-900/60 bg-gradient-to-b from-zinc-900/20 to-transparent flex items-center justify-center p-8 shadow-3xl group">
              
              {/* Outer Architectural Orbit Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-zinc-800/40 animate-[spin_120s_linear_infinite] pointer-events-none" />
              
              {/* Central Graphical Element Wrapper */}
              <div className="w-4/5 h-4/5 rounded-full bg-zinc-900/30 backdrop-blur-xl border border-zinc-800/40 flex items-center justify-center transition-all duration-700 relative shadow-inner overflow-hidden group-hover:scale-[1.02] group-hover:border-zinc-700/50">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent z-10 pointer-events-none" />
                
                {/* Image Stack Parent Container */}
                <div className="relative w-full h-full transition-transform duration-700 transform group-hover:scale-110 group-hover:-rotate-3 filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.6)]">
                  {featuredItems.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                        idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
                      }`}
                    >
                      <Image
                        src={item.imagePath}
                        alt={item.name}
                        fill
                        sizes="(max-w-420px) 100vw, 33vw"
                        className="object-cover"
                        priority={idx === 0} 
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Minimal Next Navigation Quick-Trigger Node */}
              <button 
                onClick={() => setActiveIndex((prev) => (prev + 1) % featuredItems.length)}
                className="absolute right-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-700 transition-all duration-300 shadow-xl z-20"
                aria-label="Next premium selection"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

        </div>

        {/* --- Bottom Structural Editorial Pipeline --- */}
        <div className="mt-28 pt-12 border-t border-zinc-900/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">
              Live Kitchen Pipeline Operations Engaged
            </p>
          </div>

          <Button 
            variant="link" 
            className="text-zinc-400 hover:text-white font-mono text-xs tracking-wider uppercase p-0 h-auto group flex items-center gap-1.5"
            asChild
          >
            <Link href="/menu">
              Access Complete Compendium
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Button>
        </div>

      </div>
    </section>
  )
}