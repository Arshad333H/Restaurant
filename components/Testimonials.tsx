'use client'

import * as React from 'react'
import { Star, Sparkles, Quote } from 'lucide-react'

interface TestimonialItem {
  id: number
  name: string
  role: string
  content: string
  rating: number
}

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: 'Sarah Ahmed',
    role: 'Regular Customer',
    content: "The best fried chicken I've had! Crispy on the outside, juicy on the inside. Highly recommend!",
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Johnson',
    role: 'Food Enthusiast',
    content: 'Authentic halal cooking done right. The flavors are incredible and everything is fresh. Been here 5 times!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Office Manager',
    content: 'We order catering from here for our team lunches. Always fresh, always delicious, great service!',
    rating: 5,
  },
  {
    id: 4,
    name: 'David Chen',
    role: 'Food Blogger',
    content: 'A hidden gem in the neighborhood. The spice blend is perfectly balanced, and the portions are generous.',
    rating: 5,
  },
]

// Quick utility to pull clean avatar initials from the customer's full name
function getInitials(name: string) {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 md:py-36 bg-zinc-950 text-zinc-100 overflow-hidden border-t border-zinc-900 select-none">
      
      {/* Dynamic Background Ambient Accent Environment */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(245,158,11,0.03),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.01),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* --- Header Space --- */}
        <div className="flex flex-col items-center text-center space-y-3 mb-20">
          <div className="flex items-center gap-2 text-zinc-500">
            <Sparkles className="h-3 w-3" />
            <span className="text-[10px] font-mono tracking-[0.3em] uppercase">Verified Feedback</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extralight tracking-tight text-white leading-none">
            The Patron <span className="font-serif italic font-normal text-zinc-400">Assessments.</span>
          </h2>
          <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest pt-1">
            Structural evaluations from community food enthusiasts
          </p>
        </div>

        {/* --- Testimonial Responsive Grid Matrix --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group relative bg-zinc-900/30 backdrop-blur-xl rounded-2xl p-6 border border-zinc-900/60 flex flex-col justify-between transition-all duration-500 hover:scale-[1.01] hover:border-zinc-800 hover:bg-zinc-900/50 hover:shadow-2xl overflow-hidden"
            >
              {/* Decorative Subtle Floating Graphic Accent */}
              <Quote className="absolute right-4 bottom-4 h-16 w-16 text-zinc-900/10 transition-colors duration-500 group-hover:text-zinc-900/20 pointer-events-none z-0" />

              <div className="relative z-10 space-y-4">
                {/* Micro-Analytical Rating Block */}
                <div className="flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-500 text-amber-500 filter drop-shadow-[0_0_4px_rgba(245,158,11,0.4)]"
                    />
                  ))}
                </div>

                {/* Main Assessment Quote Block */}
                <p className="text-zinc-300 text-sm font-light leading-relaxed tracking-wide min-h-[100px]">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
              </div>

              {/* Verified Custodian Info Footer */}
              <div className="relative z-10 flex items-center gap-3 pt-6 border-t border-zinc-900/80 mt-6">
                
                {/* Structural Dynamic Initials Badge */}
                <div className="h-10 w-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center font-mono text-xs font-bold text-zinc-400 group-hover:text-white group-hover:border-zinc-700 transition-colors duration-300 shadow-inner">
                  {getInitials(testimonial.name)}
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-medium tracking-wide text-white group-hover:text-orange-400 transition-colors duration-300">
                    {testimonial.name}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                    {testimonial.role}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}