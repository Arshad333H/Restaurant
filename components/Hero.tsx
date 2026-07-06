'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Flame, Star, CheckCircle2 } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 px-4 sm:px-6 lg:px-8 py-20 lg:py-0">
      {/* Background with Specific Detailed Scene and Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/Herobg.png" // Updated source to the detailed image
          alt="Atmospheric Spice Market with Tandoor and Chicken"
          fill
          className="object-cover"
          priority
        />
        {/* Retaining Subtle Background Radial Gradients over the new image for texture/focus */}
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-amber-500/10 blur-[120px] opacity-70" />
        <div className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[60%] rounded-full bg-orange-600/10 blur-[120px] opacity-70" />
        {/* A dark overlay specifically for readability, as used in successful high-contrast heroes */}
        <div className="absolute inset-0 bg-zinc-950/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Side: Left-aligned High-Contrast Text Content */}
        <div className="flex flex-col space-y-8 lg:col-span-7 text-center lg:text-left items-center lg:items-start max-w-2xl mx-auto lg:mx-0">
          
          {/* Accent Offer Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 backdrop-blur-md animate-fade-in">
            <Flame className="h-4 w-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span className="font-medium text-orange-400 uppercase tracking-widest text-xs">
              Limited Time Offer
            </span>
          </div>

          {/* Core Typography Block */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.1] uppercase font-display">
              Flame & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Spice</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-zinc-300">
              Crispy. Bold. Authentic.
            </p>
            <p className="text-zinc-400 text-base md:text-lg max-w-xl leading-relaxed font-normal">
              Experience premium fried chicken and halal cuisine prepared fresh daily with traditional recipes and bold flavors you won&apos;t forget.
            </p>
          </div>

          {/* Action Callouts */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/menu" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-zinc-950 font-black px-8 py-7 rounded-xl uppercase tracking-wider text-base shadow-lg shadow-orange-500/20 transition-all duration-300 hover:scale-[1.02]"
              >
                <Star className="mr-2 h-5 w-5 fill-current" />
                Order Now
              </Button>
            </Link>
            <Link href="#featured" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto border-amber-500/30 hover:text-white hover:border-amber-500/60 text-amber-400 hover:bg-amber-500/5 font-bold px-8 py-7 rounded-xl uppercase tracking-wider text-base transition-all duration-300"
              >
                See Menu
                <ArrowRight className="ml-2 h-5 w-5 text-orange-500" />
              </Button>
            </Link>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-zinc-800 via-zinc-800/50 to-transparent hidden lg:block" />

          {/* Trust badges */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 pt-2 border-t border-zinc-900 lg:border-0 w-full sm:w-auto justify-items-center lg:justify-items-start">
            <div className="space-y-1">
              <div className="text-3xl font-black text-white flex items-baseline gap-1">
                4.9<span className="text-orange-500 text-xl">★</span>
              </div>
              <p className="text-zinc-500 font-medium text-xs tracking-wider uppercase">1,200+ Reviews</p>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500 flex items-center gap-1.5">
                100%
              </div>
              <p className="text-zinc-500 font-medium text-xs tracking-wider uppercase">Halal Certified</p>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Depth Stack */}
        <div className="lg:col-span-5 flex items-center justify-center relative mt-8 lg:mt-0">
          <div className="relative w-full max-w-[420px] aspect-square sm:aspect-[4/5] lg:aspect-square xl:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-zinc-800 group">
            
            {/* Focal Point Image (Expanded and Contextualized) */}
            <Image
              src="/hero-fried-chicken.png" // The same background image, composed for the frame
              alt="Crispy Fried Chicken Showcase in context"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-w-1024px) 100vw, 40vw"
              priority
            />
            
            {/* Elegant Image Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />

            {/* Dynamic Glassmorphism Float Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-5 bg-zinc-950/70 backdrop-blur-md border border-zinc-800 rounded-2xl flex items-center gap-4 shadow-xl">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-xl shrink-0 shadow-inner">
                🔥
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-black text-sm tracking-wide uppercase">Fresh Daily</span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-orange-500 fill-orange-500/10" />
                </div>
                <p className="text-zinc-400 text-xs mt-0.5 font-normal">
                  Made to order using only premium ingredients.
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}