'use client'

import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import FeaturedItems from '@/components/FeaturedItems'
import BrandStory from '@/components/BrandStory'
import Testimonials from '@/components/Testimonials'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-background">
      <Navigation />
      <Hero />
      <FeaturedItems />
      <BrandStory />
      <Testimonials />
      <Footer />
    </main>
  )
}
