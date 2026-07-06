'use client'

import { Heart, Users, Flame, Leaf, type LucideIcon } from 'lucide-react'
import Image from 'next/image'

interface ValueItem {
  icon: LucideIcon
  title: string
  description: string
  bgHighlight: string
  textColor: string
}

const values: ValueItem[] = [
  {
    icon: Flame,
    title: 'Bold Flavors',
    description: 'We craft dishes with authentic spices and time-honored recipes.',
    bgHighlight: 'bg-orange-500/10 border-orange-500/30 text-orange-400',
    textColor: 'group-hover:text-orange-400',
  },
  {
    icon: Heart,
    title: 'Quality First',
    description: 'Premium ingredients sourced responsibly for every single dish.',
    bgHighlight: 'bg-red-500/10 border-red-500/30 text-red-400',
    textColor: 'group-hover:text-red-400',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We serve our neighborhood with unconditional respect and care.',
    bgHighlight: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    textColor: 'group-hover:text-amber-400',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Deeply committed to environmentally conscious urban practices.',
    bgHighlight: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    textColor: 'group-hover:text-emerald-400',
  },
]

export default function BrandStory() {
  return (
    <section className="relative py-28 md:py-36 bg-zinc-950 text-zinc-100 overflow-hidden">
      
      {/* Decorative vertical abstract background text */}
      <div className="absolute right-0 top-1/4 select-none pointer-events-none opacity-[0.02] text-[12rem] font-black uppercase tracking-widest text-white rotate-95 origin-right translate-x-12 hidden xl:block">
        Heritage
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Section 1: Split Dynamic Narrative Frame --- */}
        <div className="flex flex-col lg:flex-row gap-16 items-stretch mb-32">
          
          {/* Left Column: Interlapping Floating Image Cluster */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <div className="relative w-full max-w-[450px] aspect-[4/5]">
              {/* Main Backing Image Frame */}
              <div className="absolute top-0 left-0 w-[85%] h-[85%] rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 group">
                <Image 
                  src="/kitchen-heritage.jpg"
                  alt="Culinary prep process"
                  fill
                  className="object-cover"
                  sizes="(max-w-1024px) 80vw, 40vw"
                />
                <div className="absolute inset-0 bg-orange-950/10 mix-blend-multiply" />
              </div>

              {/* Overlapping Floating Foreground Frame */}
              <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-2xl overflow-hidden border-2 border-zinc-950 shadow-2xl z-20 transition-transform duration-500 hover:scale-105">
                <Image 
                  src="/heritage.jpg"
                  alt="Finished golden dish perfection"
                  fill
                  className="object-cover"
                  sizes="(max-w-1024px) 40vw, 20vw"
                />
              </div>

              {/* Decorative Floating Floating Badge */}
              <div className="absolute top-12 -right-6 z-30 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 shadow-xl transform rotate-3 backdrop-blur-sm hidden sm:block">
                <p className="text-xs text-orange-500 uppercase tracking-widest font-black">Est. 2026</p>
                <p className="text-xs text-zinc-400 font-medium mt-0.5">Grandmother&apos;s Recipe</p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Copyblock */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <span className="text-sm font-bold tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500 uppercase block">
                // Culinary Roots
              </span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-white leading-tight">
                Crafting flavor, <br />
                <span className="font-serif italic font-normal text-amber-400">preserving history.</span>
              </h2>
            </div>

            <div className="h-px bg-gradient-to-r from-zinc-800 to-transparent w-2/3" />

            <div className="space-y-6 text-zinc-400 text-base md:text-lg leading-relaxed font-light max-w-xl">
              <p>
                Flame & Spice stems from a simple, foundational goal: bridging the vibrant authenticity of traditional halal kitchen craft with premium, modern crisp profiles.
              </p>
              <p className="text-zinc-300 font-normal border-l-2 border-orange-500 pl-4 py-1">
                Every customized spice run and slow marinade batch mirrors the rigorous standard our founder&apos;s grandmother demanded in her own household.
              </p>
              <p>
                We do not view meals as mere nourishment—instead, they represent a communal canvas built to spark genuine connection, dialogue, and memory.
              </p>
            </div>
          </div>

        </div>

        {/* --- Section 2: Bento Grid Value Layout --- */}
        <div className="border-t border-zinc-900 pt-24">
          <div className="mb-16 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 block mb-2">[ Core Fundamentals ]</span>
            <h3 className="text-2xl sm:text-3xl font-normal text-white">
              The baseline metrics guiding our daily culinary preparation.
            </h3>
          </div>

          {/* 2x2 Clean Bento Grid Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-zinc-900 border border-zinc-900 rounded-3xl overflow-hidden">
            {values.map((value, index) => {
              const IconComponent = value.icon
              return (
                <div 
                  key={index}
                  className="group relative bg-zinc-950 p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 hover:bg-zinc-900/30"
                >
                  {/* Top Header: Icon and Index Number */}
                  <div className="flex items-center justify-between mb-8">
                    <div className={`p-3 rounded-xl border border-zinc-800 transition-all duration-300 group-hover:scale-110 ${value.bgHighlight}`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-mono text-zinc-600 group-hover:text-zinc-400 transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Info Blocks */}
                  <div>
                    <h4 className={`text-xl font-medium text-white mb-3 transition-colors duration-300 ${value.textColor}`}>
                      {value.title}
                    </h4>
                    <p className="text-zinc-400 text-sm sm:text-base leading-relaxed group-hover:text-zinc-300 transition-colors">
                      {value.description}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}