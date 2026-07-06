import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { MapPin, Clock } from 'lucide-react'

const locationData = [
  {
    tag: 'FLAGSHIP',
    name: 'Downtown Heritage District',
    address: '452 Artisan Square, Suite 100, Metropolitan City, MC 90210',
    hours: [
      { days: 'Mon - Thu', time: '11:00 AM – 10:00 PM' },
      { days: 'Fri - Sat', time: '11:00 AM – 11:30 PM' },
      { days: 'Sunday', time: '12:00 PM – 9:00 PM' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1000',
  },
  {
    tag: 'WESTSIDE TERRACE',
    name: 'The Grove Collective',
    address: '8900 West Boulevard, Building B, Garden District, MC 90214',
    hours: [
      { days: 'Mon - Sun', time: '11:30 AM – 10:00 PM' },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1000',
  },
]

export default function LocationsPage() {
  return (
    <main className="bg-white dark:bg-stone-950 text-stone-800 dark:text-stone-200 min-h-screen antialiased transition-colors duration-200">
      <Navigation />

      {/* Atmospheric Blur Hero Panel */}
      <div className="relative h-[45vh] min-h-[360px] w-full flex items-center justify-center bg-stone-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1800" 
          alt="Restaurant Dining Area" 
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 mix-blend-luminosity blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-stone-950 via-stone-950/20 to-stone-950/40" />
        
        <div className="max-w-xl mx-auto px-4 text-center relative z-10 space-y-3 pt-12">
          <h1 
            className="text-4xl sm:text-5xl text-stone-900 dark:text-white font-serif tracking-tight"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Find Us
          </h1>
          <p className="text-stone-500 dark:text-stone-400 font-light text-xs sm:text-sm leading-relaxed uppercase tracking-wider">
            Modern hospitality rooted in tradition. Discover your nearest location destination.
          </p>
        </div>
      </div>

      {/* Main Ledger Content Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        
        {/* Row 1: Flagship (Text Left, Image Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block text-[10px] font-bold tracking-widest text-red-800 dark:text-red-400 border border-red-800/20 dark:border-red-400/30 px-2 py-0.5 rounded-xs bg-red-50/50 dark:bg-red-950/30">
              {locationData[0].tag}
            </span>
            <h2 
              className="text-3xl sm:text-4xl font-serif text-stone-900 dark:text-stone-100 tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {locationData[0].name}
            </h2>
            
            <div className="space-y-4 pt-2 text-xs sm:text-sm font-light text-stone-600 dark:text-stone-400">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-red-800 dark:text-red-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed max-w-sm">{locationData[0].address}</p>
              </div>
              <div className="flex items-start gap-3 pt-2">
                <Clock className="h-4 w-4 text-stone-400 shrink-0 mt-0.5" />
                <div className="space-y-2">
                  {locationData[0].hours.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <span className="w-20 inline-block font-medium text-stone-800 dark:text-stone-300">{item.days}</span>
                      <span>{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button className="bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-800 transition-colors text-white font-medium text-[10px] tracking-widest uppercase px-5 py-3 rounded-xs shadow-xs">
                Get Directions
              </button>
              <button className="border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors text-stone-800 dark:text-stone-200 font-medium text-[10px] tracking-widest uppercase px-5 py-3 rounded-xs">
                Call Now
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-stone-100 dark:bg-stone-900 rounded-xs overflow-hidden shadow-md border border-stone-200/60 dark:border-stone-800 aspect-[4/3] sm:aspect-[16/10]">
            <img 
              src={locationData[0].imageUrl} 
              alt={locationData[0].name}
              className="w-full h-full object-cover hover:scale-101 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Mid-Page Editorial Abstract Banner from image_2026-07-06_071541819.jpg */}
        <div className="w-full rounded-xs py-16 px-8 relative overflow-hidden bg-gradient-to-r from-amber-200/40 via-rose-100/30 to-orange-200/40 dark:from-stone-900 dark:via-stone-900 dark:to-stone-900 border border-amber-100/40 dark:border-stone-800 text-center space-y-2">
          <p className="text-[10px] tracking-widest uppercase font-medium text-amber-800 dark:text-amber-500">AURORA BISTRO</p>
          <h3 className="text-xl font-serif text-stone-900 dark:text-stone-100 tracking-wide">Global Destinations & Spaces</h3>
          <div className="w-8 h-[1px] bg-amber-600/60 mx-auto my-2" />
          <p className="text-stone-500 dark:text-stone-400 font-light text-[11px] max-w-xs mx-auto">Crafting welcoming culinary neighborhood hubs internationally.</p>
        </div>

        {/* Row 2: Westside Terrace (Image Left, Text Right Flipped Architecture) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
          <div className="lg:col-span-7 bg-stone-100 dark:bg-stone-900 rounded-xs overflow-hidden shadow-md border border-stone-200/60 dark:border-stone-800 aspect-[4/3] sm:aspect-[16/10] order-last lg:order-first">
            <img 
              src={locationData[1].imageUrl} 
              alt={locationData[1].name}
              className="w-full h-full object-cover hover:scale-101 transition-transform duration-500"
            />
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pl-6">
            <span className="inline-block text-[10px] font-bold tracking-widest text-red-800 dark:text-red-400 border border-red-800/20 dark:border-red-400/30 px-2 py-0.5 rounded-xs bg-red-50/50 dark:bg-red-950/30">
              {locationData[1].tag}
            </span>
            <h2 
              className="text-3xl sm:text-4xl font-serif text-stone-900 dark:text-stone-100 tracking-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {locationData[1].name}
            </h2>
            
            <div className="space-y-4 pt-2 text-xs sm:text-sm font-light text-stone-600 dark:text-stone-400">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-red-800 dark:text-red-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed max-w-sm">{locationData[1].address}</p>
              </div>
              <div className="flex items-start gap-3 pt-2">
                <Clock className="h-4 w-4 text-stone-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {locationData[1].hours.map((item, idx) => (
                    <div key={idx} className="flex gap-4">
                      <span className="w-20 inline-block font-medium text-stone-800 dark:text-stone-300">{item.days}</span>
                      <span>{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button className="bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-800 transition-colors text-white font-medium text-[10px] tracking-widest uppercase px-5 py-3 rounded-xs shadow-xs">
                Get Directions
              </button>
              <button className="border border-stone-300 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors text-stone-800 dark:text-stone-200 font-medium text-[10px] tracking-widest uppercase px-5 py-3 rounded-xs">
                Call Now
              </button>
            </div>
          </div>
        </div>

      </section>

      {/* Decorative Signature Clean Minimal Footer Gap */}
      <section className="py-16 border-t border-stone-100 dark:border-stone-900 bg-stone-50/30 dark:bg-stone-950/20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-stone-400 text-xs font-light">More spaces scheduled across metropolitan neighborhoods upcoming.</p>
        </div>
      </section>

      <Footer />
    </main>
  )
}