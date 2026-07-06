'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="relative bg-black text-zinc-200 border-t border-zinc-900/80 selection:bg-orange-500 selection:text-black antialiased overflow-hidden">
      {/* Structural Atmospheric Vignettes */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[250px] bg-gradient-to-b from-orange-600/10 to-transparent rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-gradient-to-tl from-zinc-800/20 to-transparent rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Top Border Accent Accent Line */}
      <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-12">
        {/* Dynamic Architectural Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 pb-16 border-b border-zinc-900/60">
          
          {/* Column Group A: Brand Identity Core (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-orange-600 animate-pulse" />
                <h3 className="text-2xl font-black tracking-tighter uppercase font-sans text-white">
                  Flame <span className="text-zinc-500">&amp;</span> Spice
                </h3>
              </div>
              <p className="text-zinc-400 font-normal text-sm sm:text-base leading-relaxed max-w-sm">
                Premium fried chicken and curated culinary menus prepared fresh daily with bold, unforgettable profiles.
              </p>
            </div>
            
            <div className="pt-2">
              <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-900 text-[10px] font-mono text-zinc-500 tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" /> 
                New York Culinary Collective
              </div>
            </div>
          </div>

          {/* Column Group B: Structural Metadata Nodes (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-6">
            
            {/* Hours Node */}
            <div className="space-y-5">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 flex items-center gap-2">
                <svg className="h-3.5 w-3.5 text-orange-500/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Operational
              </h4>
              <ul className="space-y-3.5 text-xs text-zinc-400">
                <li className="flex flex-col gap-1 border-l border-zinc-900 pl-3">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-600 font-bold">WKDY</span> 
                  <span className="text-zinc-300 font-medium">10am &mdash; 11pm</span>
                </li>
                <li className="flex flex-col gap-1 border-l border-zinc-900 pl-3">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-600 font-bold">WKND</span> 
                  <span className="text-zinc-300 font-medium">10am &mdash; 01am</span>
                </li>
                <li className="flex flex-col gap-1 border-l border-zinc-900 pl-3">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-600 font-bold">SUNDAY</span> 
                  <span className="text-zinc-300 font-medium">11am &mdash; 10pm</span>
                </li>
              </ul>
            </div>

            {/* Connection Channels Node */}
            <div className="space-y-5">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 flex items-center gap-2">
                <svg className="h-3.5 w-3.5 text-rose-500/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Contact
              </h4>
              <ul className="space-y-4 text-xs">
                <li className="flex flex-col gap-1 group">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-600 font-bold">Voice Line</span>
                  <a href="tel:5551234567" className="text-zinc-300 group-hover:text-white transition-colors duration-200 font-medium">
                    (555) 123-4567
                  </a>
                </li>
                <li className="flex flex-col gap-1 group">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-zinc-600 font-bold">Digital Desk</span>
                  <a href="mailto:hello@flameandspice.com" className="text-zinc-300 group-hover:text-white transition-colors duration-200 break-all font-medium">
                    hello@flameandspice.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Physical Location Node */}
            <div className="space-y-5">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-600 flex items-center gap-2">
                <svg className="h-3.5 w-3.5 text-violet-500/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Address
              </h4>
              <div className="text-xs text-zinc-300 space-y-1 font-medium leading-relaxed">
                <p className="text-white">123 Main Street</p>
                <p>Downtown, NY 10001</p>
                <span className="inline-block text-zinc-600 text-[9px] font-mono uppercase tracking-widest font-bold mt-2 pt-1 border-t border-zinc-900 w-full">
                  United States
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Minimalist Utility Footer Deck */}
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Navigation Clean Row */}
          <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4 text-[11px] font-mono font-semibold text-zinc-500 uppercase tracking-widest">
            <Link href="/menu" className="hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-orange-500 hover:after:w-full after:transition-all">Menu</Link>
            <Link href="/about" className="hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-orange-500 hover:after:w-full after:transition-all">About</Link>
            <Link href="/locations" className="hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-orange-500 hover:after:w-full after:transition-all">Locations</Link>
            <Link href="/contact" className="hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-orange-500 hover:after:w-full after:transition-all">Contact</Link>
            <Link href="/careers" className="hover:text-white transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-orange-500 hover:after:w-full after:transition-all">Careers</Link>
          </div>

          {/* Icon Link Containers */}
          <div className="flex items-center gap-3">
            <a href="#" className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-800 hover:bg-zinc-900/50 transition-all duration-200" aria-label="Instagram">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-800 hover:bg-zinc-900/50 transition-all duration-200" aria-label="Twitter">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
            <a href="#" className="h-10 w-10 rounded-xl bg-zinc-950 border border-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:border-zinc-800 hover:bg-zinc-900/50 transition-all duration-200" aria-label="Support Matrix">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </a>
          </div>

        </div>

        {/* Dynamic Meta Stamp */}
        <div className="mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-zinc-600 border-t border-zinc-900/40">
          <p>&copy; {new Date().getFullYear()} Flame &amp; Spice. All rights reserved.</p>
          <p className="tracking-widest uppercase text-zinc-700 font-bold">Made with intent in NYC</p>
        </div>

      </div>
    </footer>
  )
}