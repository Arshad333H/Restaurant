import Navigation from '@/components/Navigation'
import Link from 'next/link'
import Footer from '@/components/Footer'
import { ShieldCheck, Flame, Heart } from 'lucide-react'

export default function AboutPage() {
  return (
    <main className="bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-200 min-h-screen antialiased transition-colors duration-200">
      <Navigation />

      {/* SECTION 1: EDITORIAL HERO (Exact match for Screenshot 2026-07-06 072232.png) */}
      <section className="pt-20 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Brand Intro */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-bold tracking-widest text-red-800 dark:text-red-400 uppercase">
              Our Origin
            </p>
            <h1 
              className="text-4xl sm:text-6xl text-stone-950 dark:text-white font-serif tracking-tight leading-[1.15]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Crafting a New <br />
              <span className="italic text-red-800 dark:text-red-500">Heritage.</span>
            </h1>
            <p className="text-stone-600 dark:text-stone-400 font-light text-sm sm:text-base leading-relaxed max-w-xl">
              Based on the belief that fast food doesn&apos;t have to mean mindless, we&apos;ve married the soul of traditional hospitality with a modern, high-energy culinary edge.
            </p>
          </div>

          {/* Right Hero Frame Block with Side-Overlapping Philosophy Panel */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            {/* Outer Editorial cream/tan placard base container */}
            <div className="bg-[#f4efe6] dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 p-6 pb-12 shadow-xl max-w-xl w-full rounded-xs grid grid-cols-12 gap-4 relative">
              
              {/* Left Side: Chef Image spanning 7 columns */}
              <div className="col-span-7 aspect-[4/5] overflow-hidden bg-stone-200 dark:bg-stone-800 shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800" 
                  alt="Chef plating dish"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Right Side: Philosophy text panel exactly matching the image presentation */}
              <div className="col-span-5 flex flex-col justify-start pt-4 pl-2 space-y-4">
                <div className="space-y-1">
                  <h4 
                    className="font-serif text-sm font-bold tracking-tight text-stone-900 dark:text-stone-100 uppercase border-b border-stone-400/40 pb-1"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Our <br />Philosophy
                  </h4>
                </div>
                <p className="text-[11px] text-stone-700 dark:text-stone-300 font-light leading-relaxed">
                  In the pursuit of tradition, the Chef selects every ingredient with a profound respect for standard values. Every dish is crafted with an uncompromising culinary edge.
                </p>
                <div className="pt-2">
                  <button className="bg-red-800 hover:bg-red-900 text-white text-[10px] font-bold tracking-widest uppercase px-4 py-2 rounded-xs transition-colors shadow-xs">
                    Next
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 2: FOUNDER QUOTE & DUAL-IMAGE STORY */}
      <section className="py-20 bg-stone-100/50 dark:bg-stone-900/30 border-y border-stone-200/60 dark:border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative Quote Stack */}
            <div className="lg:col-span-6 space-y-6 border-l-2 border-red-800/20 dark:border-red-500/30 pl-6 lg:pl-8">
              <h2 
                className="text-2xl sm:text-3xl font-serif text-stone-950 dark:text-stone-100 tracking-tight leading-snug"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                &ldquo;It started with a recipe, but it became a community.&rdquo;
              </h2>
              <div className="space-y-4 font-light text-stone-600 dark:text-stone-400 text-xs sm:text-sm leading-relaxed max-w-xl">
                <p>
                  Flame & Spice didn&apos;t set out to open just another neighborhood space. After years of experimenting with balancing distinct culinary dimensions, our mission became plain: serve the standard of exceptional cuisine in an open environment.
                </p>
                <p>
                  Every element blend, every custom rub, and every batch sourced from our partners is chosen with intention. We believe that when you respect the process, the guest directly tastes the value.
                </p>
              </div>
              <p className="text-xs font-bold tracking-wider text-stone-900 dark:text-stone-300 italic pt-2">
                — The Flame & Spice Leadership Team
              </p>
            </div>

            {/* Right Side Asymmetric Collage */}
            <div className="lg:col-span-6 flex items-center justify-center gap-4">
              <div className="w-1/2 aspect-[4/5] rounded-xs overflow-hidden shadow-md border border-stone-200 dark:border-stone-800 mt-8">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600" 
                  alt="Preparing food seasoning" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-1/2 aspect-[4/5] rounded-xs overflow-hidden shadow-md border border-stone-200 dark:border-stone-800 mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=600" 
                  alt="Modern dining interior" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT WE STAND FOR */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
        <div className="space-y-2">
          <p className="text-[10px] font-bold tracking-widest text-red-800 dark:text-red-400 uppercase">Core Principles</p>
          <h2 
            className="text-3xl sm:text-4xl font-serif text-stone-950 dark:text-white"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What we stand for.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          
          {/* Card 1 */}
          <div className="bg-white dark:bg-stone-900/50 p-8 border border-stone-200/80 dark:border-stone-900 rounded-xs space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xs bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-800 dark:text-red-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-md font-bold text-stone-900 dark:text-stone-100">Strictly Halal</h3>
            <p className="text-stone-500 dark:text-stone-400 font-light text-xs sm:text-sm leading-relaxed">
              We source our poultry directly from certified providers. Halal standardizations ensure quality, cleanliness, and process ethics are never compromised for corporate speed.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-stone-900/50 p-8 border border-stone-200/80 dark:border-stone-900 rounded-xs space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xs bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-800 dark:text-red-400">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="text-md font-bold text-stone-900 dark:text-stone-100">Never Frozen</h3>
            <p className="text-stone-500 dark:text-stone-400 font-light text-xs sm:text-sm leading-relaxed">
              Freshness is our obsession. Materials arrive daily and components are mixed hand-to-pan. Because when it comes to depth of flavor, there are no shortcuts.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-stone-900/50 p-8 border border-stone-200/80 dark:border-stone-900 rounded-xs space-y-4 shadow-xs">
            <div className="w-10 h-10 rounded-xs bg-red-50 dark:bg-red-950/40 flex items-center justify-center text-red-800 dark:text-red-400">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-md font-bold text-stone-900 dark:text-stone-100">Community Rooted</h3>
            <p className="text-stone-500 dark:text-stone-400 font-light text-xs sm:text-sm leading-relaxed">
              We don&apos;t just serve neighborhoods; we build ecosystems within them. From local sourcing networks to civic support, we plant firm seeds where we operate.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 4: THE CHRONOLOGICAL TIMELINE (A Journey of Flavor) */}
      <section className="bg-stone-900 dark:bg-stone-950 text-white py-24 border-t border-stone-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="text-center space-y-2">
            <h2 
              className="text-3xl sm:text-4xl font-serif tracking-tight text-stone-100"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              A Journey of Flavor
            </h2>
          </div>

          <div className="space-y-24 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-[1px] before:bg-stone-800">
            
            {/* Year Milestone 2021 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center relative">
              <div className="sm:text-right space-y-2 pl-8 sm:pl-0 sm:pr-12">
                <span className="text-4xl font-serif font-bold text-red-700 block">2021</span>
                <h4 className="text-md font-bold text-stone-200">The First Spark</h4>
                <p className="text-stone-400 font-light text-xs sm:text-sm leading-relaxed max-w-md sm:ml-auto">
                  Opening our primary kitchen workspace in the heart of the city, bringing an uncompromising version of fresh, high-heat cooking to our first local supporters.
                </p>
              </div>
              <div className="pl-8 sm:pl-12">
                <div className="aspect-[16/10] bg-stone-800 rounded-xs overflow-hidden border border-stone-700 shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&q=80&w=600" 
                    alt="First original food location establishment" 
                    className="w-full h-full object-cover grayscale opacity-80"
                  />
                </div>
              </div>
            </div>

            {/* Year Milestone 2023 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center relative">
              <div className="pl-8 sm:pl-0 sm:pr-12 order-last sm:order-first">
                <div className="aspect-[16/10] bg-stone-800 rounded-xs overflow-hidden border border-stone-700 shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=600" 
                    alt="Community gathering dining table" 
                    className="w-full h-full object-cover opacity-90"
                  />
                </div>
              </div>
              <div className="sm:text-left space-y-2 pl-8 sm:pl-12">
                <span className="text-4xl font-serif font-bold text-red-700 block">2023</span>
                <h4 className="text-md font-bold text-stone-200">Neighborhood Expansion</h4>
                <p className="text-stone-400 font-light text-xs sm:text-sm leading-relaxed max-w-md">
                  Branching into sibling spaces across metropolitan boroughs. Building specialized hubs that directly honor distinct local cultures.
                </p>
              </div>
            </div>

            {/* Year Milestone 2026 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center relative">
              <div className="sm:text-right space-y-2 pl-8 sm:pl-0 sm:pr-12">
                <span className="text-4xl font-serif font-bold text-red-700 block">2026</span>
                <h4 className="text-md font-bold text-stone-200">The Future is Golden</h4>
                <p className="text-stone-400 font-light text-xs sm:text-sm leading-relaxed max-w-md sm:ml-auto">
                  Elevating the culinary landscape with sustainable operations, upgraded menus, and highly experiential ambient dining modules.
                </p>
              </div>
              <div className="pl-8 sm:pl-12">
                <div className="aspect-[16/10] bg-stone-800 rounded-xs overflow-hidden border border-stone-700 shadow-md">
                  <img 
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600" 
                    alt="Modern flagship branch layout design" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: SIGNATURE CTA BAND */}
      <section className="py-24 text-center space-y-6 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-950">
  <h2 
    className="text-2xl sm:text-3xl font-serif text-stone-950 dark:text-white"
    style={{ fontFamily: 'Playfair Display, serif' }}
  >
    Ready to taste the legacy?
  </h2>
  <div className="flex items-center justify-center gap-4">
    <Link href="/menu" className="bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-800 transition-colors text-white text-xs font-bold tracking-widest uppercase px-6 py-3.5 rounded-xs shadow-xs inline-block">
      View Menu
    </Link>
    <Link href="/locations" className="border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 text-xs font-bold tracking-widest uppercase px-6 py-3.5 rounded-xs hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors inline-block">
      Find Location
    </Link>
  </div>
</section>

      <Footer />
    </main>
  )
}