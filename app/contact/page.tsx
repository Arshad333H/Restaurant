'use client'

import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [activeFaq, setActiveFaq] = useState<number | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSubmitted(false), 4000)
    }, 1200)
  }

  const faqs = [
    { q: "Private catering minimums?", a: "Custom arrangements typically begin for groups of 12 or more. Reach out via the form with your date details." },
    { q: "Venue buyout availability?", a: "Yes, full and partial buyouts are available with custom curated culinary menus with 4 weeks advance notice." }
  ]

  return (
    <main className="min-h-screen relative overflow-x-hidden antialiased">
      <Navigation />

      {/* Ambient Lighting Overlays */}
      <div className="absolute top-0 right-0 w-[800px] h-[500px] bg-gradient-to-b from-orange-600/10 via-amber-600/5 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 left-[-10%] w-[600px] h-[600px] bg-rose-600/5 rounded-full blur-[160px] pointer-events-none -z-10" />

      {/* Main Structural Container */}
      <section className="pt-32 pb-24 lg:pt-48 lg:pb-36 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* LEFT COLUMN: Editorial Context & Quick Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-36 space-y-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-orange-600 dark:text-orange-400 tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                Inquiries Desk
              </div>
              <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-zinc-950 dark:text-white uppercase leading-none">
                Design <br />
                Your Experience
              </h1>
              <p className="text-zinc-600 dark:text-zinc-400 font-light text-base sm:text-lg leading-relaxed max-w-md">
                Have a vision for custom private layouts, boutique catering configurations, or general space inquiries? Let’s map it out.
              </p>
            </div>

            {/* Communication Grid Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-zinc-200 dark:border-zinc-900 pt-8">
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-900/80 hover:border-zinc-300 dark:hover:border-zinc-800 transition-colors">
                <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 mb-2">
                  <svg className="h-4 w-4 text-orange-500 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <span className="text-xs font-mono tracking-wider uppercase text-zinc-400 dark:text-zinc-500">Voice Line</span>
                </div>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">(555) 123-4567</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">Daily &bull; 10am — 11pm</p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-900/80 hover:border-zinc-300 dark:hover:border-zinc-800 transition-colors">
                <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 mb-2">
                  <svg className="h-4 w-4 text-rose-500 dark:text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <span className="text-xs font-mono tracking-wider uppercase text-zinc-400 dark:text-zinc-500">Digital Desk</span>
                </div>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">hello@flameandspice.com</p>
                <p className="text-[11px] text-rose-600 dark:text-rose-400/70 mt-0.5 font-mono">Response &lt; 24h</p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-900/80 hover:border-zinc-300 dark:hover:border-zinc-800 transition-colors">
                <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 mb-2">
                  <svg className="h-4 w-4 text-violet-500 dark:text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span className="text-xs font-mono tracking-wider uppercase text-zinc-400 dark:text-zinc-500">Location Base</span>
                </div>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">123 Main Street</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">New York, NY 10001</p>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-900/80 hover:border-zinc-300 dark:hover:border-zinc-800 transition-colors">
                <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 mb-2">
                  <svg className="h-4 w-4 text-emerald-500 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span className="text-xs font-mono tracking-wider uppercase text-zinc-400 dark:text-zinc-500">Hours Context</span>
                </div>
                <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">WKDY: 10am — 11pm</p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400/60 font-mono mt-0.5">WKND: 10am — 01am</p>
              </div>
            </div>

            {/* Contextual FAQ Block */}
            <div className="border-t border-zinc-200 dark:border-zinc-900 pt-8 space-y-3 hidden sm:block">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-500 flex items-center gap-2">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Fast Clarifications
              </h4>
              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-zinc-200 dark:border-zinc-900 rounded-xl overflow-hidden bg-white dark:bg-zinc-950">
                    <button 
                      type="button"
                      onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-3.5 text-left text-xs text-zinc-700 dark:text-zinc-300 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <svg className={`h-3 w-3 text-zinc-500 transition-transform duration-300 ${activeFaq === i ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9"/></svg>
                    </button>
                    {activeFaq === i && (
                      <div className="p-3.5 pt-0 text-xs text-zinc-600 dark:text-zinc-400 font-light border-t border-zinc-100 dark:border-zinc-900/40 leading-relaxed bg-zinc-50/50 dark:bg-zinc-900/10">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Asymmetrical Framed Form Console */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-900 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl dark:shadow-2xl relative overflow-hidden">
              
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-300 dark:via-zinc-700/40 to-transparent" />
              
              <div className="mb-8">
                <h2 className="text-lg font-bold text-zinc-950 dark:text-white tracking-tight">Direct Channel</h2>
                <p className="text-xs text-zinc-500 mt-1">Fields marked with an asterisk (*) are required for operational routing.</p>
              </div>

              {submitted && (
                <div className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-medium flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  <span>Message received safely. Our client relations desk will contact you soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900/80 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all"
                      placeholder="Jane Doe"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900/80 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Subject Parameter *
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900/80 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all"
                    placeholder="E.g., Catering Request, Space Booking"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    Message Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-900/80 rounded-xl px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-700 focus:outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all resize-none"
                    placeholder="Share your ideal timelines, guest counts, or custom specifications..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-xl bg-zinc-950 dark:bg-white hover:bg-zinc-900 dark:hover:bg-zinc-100 text-white dark:text-zinc-950 font-medium text-sm transition-all shadow-md flex items-center justify-center gap-2 group disabled:opacity-40"
                >
                  <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
                  {!isSubmitting && (
                    <svg className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 15"/></svg>
                  )}
                </Button>
              </form>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  )
}