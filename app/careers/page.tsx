'use client'

import { useState, useRef, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { MapPin, Briefcase, X, FileText, Send, User, Mail, Phone, ChevronDown, Utensils, TrendingUp, Users } from 'lucide-react'

const jobPostings = [
  {
    id: 1,
    category: 'KITCHEN',
    title: 'Head Chef',
    location: 'Downtown Manhattan',
    type: 'Full-Time',
    description: 'Lead our kitchen team and create innovative dishes based on our traditional recipes.',
  },
  {
    id: 2,
    category: 'KITCHEN',
    title: 'Line Cook',
    location: 'Midtown East',
    type: 'Full-Time',
    description: 'Prepare high-quality dishes with precision and consistency.',
  },
  {
    id: 3,
    category: 'FRONT OF HOUSE',
    title: 'Server/Host',
    location: 'Brooklyn Heights',
    type: 'Part-Time',
    description: 'Provide excellent customer service and ensure dining experience excellence.',
  },
  {
    id: 4,
    category: 'LOGISTICS',
    title: 'Delivery Driver',
    location: 'Queens Plaza',
    type: 'Part-Time',
    description: 'Deliver food orders and represent our brand in the community.',
  },
  {
    id: 5,
    category: 'KITCHEN',
    title: 'Kitchen Assistant',
    location: 'Downtown Manhattan',
    type: 'Full-Time',
    description: 'Support kitchen operations and maintain food safety standards.',
  },
]

const uniqueLocations = ['All Locations', ...Array.from(new Set(jobPostings.map(j => j.location)))]
const uniqueCategories = ['All Roles', ...Array.from(new Set(jobPostings.map(j => j.category)))]

interface ApplicationForm {
  name: string
  email: string
  phone: string
  position: string
  experience: string
  resume: File | null
}

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<typeof jobPostings[0] | { title: string } | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState<ApplicationForm>({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    resume: null,
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  // Filter States
  const [selectedLocation, setSelectedLocation] = useState('All Locations')
  const [selectedCategory, setSelectedCategory] = useState('All Roles')
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false)
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false)

  const locationRef = useRef<HTMLDivElement>(null)
  const categoryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setLocationDropdownOpen(false)
      }
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
        setCategoryDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredJobs = jobPostings.filter((job) => {
    const matchesLocation = selectedLocation === 'All Locations' || job.location === selectedLocation
    const matchesCategory = selectedCategory === 'All Roles' || job.category === selectedCategory
    return matchesLocation && matchesCategory
  })

  const openApplicationModal = (job: typeof jobPostings[0] | { title: string }) => {
    setSelectedJob(job)
    setFormData({ ...formData, position: job.title })
    setIsModalOpen(true)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFormData((prev) => ({ ...prev, resume: file }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', position: '', experience: '', resume: null })
      setTimeout(() => {
        setSubmitted(false)
        setIsModalOpen(false)
      }, 2000)
    }, 1200)
  }

  const scrollToPositions = () => {
    document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="bg-white dark:bg-stone-950 min-h-screen text-stone-800 dark:text-stone-200 antialiased transition-colors duration-200">
      <Navigation />

      {/* Hero Section from image_2026-07-06_070605624.png */}
      <div className="relative h-[80vh] min-h-[550px] w-full flex items-center justify-center bg-stone-900 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=1800" 
          alt="Kitchen Crew" 
          className="absolute inset-0 w-full h-full object-cover object-center opacity-45 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-transparent to-stone-950/50" />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
          <p className="text-amber-400 font-medium text-xs tracking-widest uppercase">WORK WITH FAMILY</p>
          <h1 
            className="text-4xl sm:text-5xl md:text-6xl text-white font-serif tracking-tight leading-tight max-w-3xl mx-auto"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Great taste starts with <br />
            <span className="italic font-normal text-stone-200">great people.</span>
          </h1>
          <p className="text-stone-300 font-light text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            We are always looking for warm, dedicated individuals who manage hospitality with genuine quality and craft items from the heart.
          </p>
          <div className="pt-4">
            <button 
              onClick={scrollToPositions}
              className="bg-red-800 hover:bg-red-900 dark:bg-red-700 dark:hover:bg-red-800 transition-colors text-white font-medium text-xs tracking-widest uppercase px-8 py-4 rounded-xs shadow-md"
            >
              View Open Positions
            </button>
          </div>
        </div>
      </div>

      {/* Culture Asymmetric Grid Section from image_2026-07-06_070605624.png */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl font-serif text-stone-900 dark:text-stone-100 tracking-wide inline-block relative pb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            The Restaurant Culture
          </h2>
          <div className="w-12 h-[2px] bg-red-800 dark:bg-red-600 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
          {/* Card 1: Culinary Craftsmanship */}
          <div className="md:col-span-2 bg-stone-50 dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-8 rounded-xs relative overflow-hidden flex flex-col justify-center">
            <div className="absolute right-6 bottom-0 text-stone-200/50 dark:text-stone-800/40 pointer-events-none">
              <Utensils className="w-40 h-40 stroke-[0.5]" />
            </div>
            <div className="relative z-10 space-y-3 max-w-xl">
              <Utensils className="h-5 w-5 text-red-800 dark:text-red-500" />
              <h3 className="text-xl font-serif text-stone-900 dark:text-stone-100">Culinary Craftsmanship</h3>
              <p className="text-stone-600 dark:text-stone-400 text-xs font-light leading-relaxed">
                Master the details of real, honest scratch food production. We trade shortcuts for culinary integrity and design spaces where traditional recipes meet modern execution.
              </p>
            </div>
          </div>

          {/* Card 2: Growth Mindset */}
          <div className="bg-red-900 dark:bg-red-950 text-stone-100 p-8 rounded-xs flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-3">
              <h3 className="text-xl font-serif text-white">Growth Mindset</h3>
              <p className="text-stone-200/90 text-xs font-light leading-relaxed">
                From kitchen lines to regional leadership—we actively invest in your personal roadmap with structured training paths and clear paths upward.
              </p>
            </div>
            <TrendingUp className="h-6 w-6 text-amber-400" />
          </div>

          {/* Card 3: Community Roots */}
          <div className="bg-stone-50 dark:bg-stone-900 border border-stone-100 dark:border-stone-800 p-8 rounded-xs flex flex-col justify-center space-y-3">
            <Users className="h-5 w-5 text-red-800 dark:text-red-500" />
            <h3 className="text-xl font-serif text-stone-900 dark:text-stone-100">Community Roots</h3>
            <p className="text-stone-600 dark:text-stone-400 text-xs font-light leading-relaxed">
              We aren&apos;t just here to plate dinner. We grow deep ties with our immediate neighborhoods, local suppliers, and guests daily.
            </p>
          </div>

          {/* Card 4: Competitive Benefits */}
          <div className="md:col-span-2 relative rounded-xs overflow-hidden group flex items-end p-8 bg-stone-900">
            <img 
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1200" 
              alt="Plating Food" 
              className="absolute inset-0 w-full h-full object-cover object-center opacity-40 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
            <div className="relative z-10 space-y-2 max-w-xl">
              <h3 className="text-xl font-serif text-white">Competitive Benefits</h3>
              <p className="text-stone-300 text-xs font-light leading-relaxed">
                Premium pay structures, reliable flexible shifts, and comprehensive wellbeing options designed around your lifestyle realities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions Ledger Section from image_2026-07-06_070605624.png */}
      <section id="open-positions" className="py-24 bg-stone-50/60 dark:bg-stone-900/40 border-t border-stone-100 dark:border-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-stone-200/80 dark:border-stone-800 pb-6 mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-serif text-stone-900 dark:text-stone-100" style={{ fontFamily: 'Playfair Display, serif' }}>Open Positions</h2>
              <p className="text-stone-500 dark:text-stone-400 font-light text-xs mt-1">Find your workspace parameters and join the table.</p>
            </div>
            
            {/* Functional Toggle Components mapping layouts of image_2026-07-06_070605624.png */}
            <div className="flex items-center gap-3 self-start md:self-auto z-20">
              
              {/* Location Select Toggle */}
              <div ref={locationRef} className="relative">
                <div 
                  onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                  className="inline-flex items-center justify-between gap-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 text-xs text-stone-700 dark:text-stone-300 rounded-sm cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 min-w-[160px]"
                >
                  <span className="truncate">{selectedLocation}</span>
                  <ChevronDown className={`h-3 w-3 text-stone-400 transition-transform ${locationDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
                {locationDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-sm shadow-lg py-1 z-30 max-h-60 overflow-y-auto">
                    {uniqueLocations.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          setSelectedLocation(loc)
                          setLocationDropdownOpen(false)
                        }}
                        className={`w-full text-left px-3 py-2 text-xs transition-colors block truncate ${selectedLocation === loc ? 'bg-stone-100 dark:bg-stone-800 font-medium text-stone-900 dark:text-stone-100' : 'text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800/50'}`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Category/Role Select Toggle */}
              <div ref={categoryRef} className="relative">
                <div 
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                  className="inline-flex items-center justify-between gap-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 px-3 py-2 text-xs text-stone-700 dark:text-stone-300 rounded-sm cursor-pointer hover:bg-stone-50 dark:hover:bg-stone-800 min-w-[160px]"
                >
                  <span className="truncate">{selectedCategory === 'All Roles' ? 'All Roles' : selectedCategory}</span>
                  <ChevronDown className={`h-3 w-3 text-stone-400 transition-transform ${categoryDropdownOpen ? 'rotate-180' : ''}`} />
                </div>
                {categoryDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-sm shadow-lg py-1 z-30">
                    {uniqueCategories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat)
                          setCategoryDropdownOpen(false)
                        }}
                        className={`w-full text-left px-3 py-2 text-xs transition-colors block truncate ${selectedCategory === cat ? 'bg-stone-100 dark:bg-stone-800 font-medium text-stone-900 dark:text-stone-100' : 'text-stone-600 dark:text-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800/50'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* Cards Grid Ledger outputting live recalculated lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 rounded-xs p-6 flex flex-col justify-between min-h-[220px] shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-medium tracking-wider mb-4">
                      <span className="text-amber-600 dark:text-amber-500 uppercase">{job.category}</span>
                      <span className="text-stone-400 dark:text-stone-500 uppercase font-light">{job.type}</span>
                    </div>
                    <h3 className="text-xl font-serif text-stone-900 dark:text-stone-100 mb-2">{job.title}</h3>
                    <div className="flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400 font-light mb-6">
                      <MapPin className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                      <span>{job.location}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => openApplicationModal(job)}
                    className="w-full text-center border border-stone-800 dark:border-stone-300 hover:bg-stone-900 dark:hover:bg-stone-100 hover:text-white dark:hover:text-stone-900 transition-colors text-stone-900 dark:text-stone-100 font-medium text-[11px] tracking-widest uppercase py-3 rounded-xs"
                  >
                    Apply Now
                  </button>
                </div>
              ))
            ) : (
              <div className="md:col-span-2 bg-stone-100/40 dark:bg-stone-900/20 border border-stone-200 dark:border-stone-800 rounded-xs p-8 text-center flex flex-col items-center justify-center min-h-[220px]">
                <p className="text-xs text-stone-500 dark:text-stone-400 font-light">No exact openings match your chosen parameters currently.</p>
              </div>
            )}

            {/* Always Visible General Application Catch-All Card */}
            <div className="bg-stone-100/70 dark:bg-stone-900/60 border border-dashed border-stone-300 dark:border-stone-800 rounded-xs p-6 flex flex-col items-center justify-center text-center min-h-[220px]">
              <h3 className="text-lg font-serif text-stone-900 dark:text-stone-100 mb-2">Don&apos;t see your role?</h3>
              <p className="text-stone-500 dark:text-stone-400 font-light text-xs max-w-[220px] leading-relaxed mb-6">
                We are always open to meeting brilliant talent. Send us your resume anytime.
              </p>
              <button 
                onClick={() => openApplicationModal({ title: 'General Application' })}
                className="text-red-800 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 font-semibold text-xs tracking-wider uppercase underline underline-offset-4"
              >
                General Application
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Submission Modal Frame Component */}
      {isModalOpen && selectedJob && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 rounded-xs max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-stone-200 dark:border-stone-800 flex flex-col">
            
            <div className="bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 px-6 py-5 flex justify-between items-center sticky top-0 z-10">
              <div>
                <h2 className="text-base font-serif text-stone-900 dark:text-stone-100">Application Entry</h2>
                <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 font-light">Target Profile: <span className="font-medium text-red-800 dark:text-red-400">{selectedJob.title}</span></p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-700 dark:hover:text-stone-300 p-1 rounded-lg"><X className="h-5 w-5" /></button>
            </div>

            <div className="p-6 overflow-y-auto">
              {submitted && (
                <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900 text-xs rounded-sm">
                  Application registered successfully.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-stone-400" /> Full Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-sm px-3.5 py-2 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-400 dark:focus:border-stone-600" placeholder="E.g., Michael Chang" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-stone-400" /> Email *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-sm px-3.5 py-2 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-400 dark:focus:border-stone-600" placeholder="name@example.com" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 text-stone-400" /> Phone *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-sm px-3.5 py-2 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-400 dark:focus:border-stone-600" placeholder="(555) 000-0000" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-stone-700 dark:text-stone-300">Experience Statement</label>
                  <textarea name="experience" value={formData.experience} onChange={handleInputChange} rows={3} className="w-full bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-sm px-3.5 py-2 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-400 dark:focus:border-stone-600 resize-none" placeholder="Brief statement of previous milestones..." />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-stone-700 dark:text-stone-300 flex items-center gap-1.5"><FileText className="h-3.5 w-3.5 text-stone-400" /> Resume / Work Dossier (.pdf, .png, .jpg)</label>
                  <div className="relative border border-dashed border-stone-300 dark:border-stone-700 rounded-sm bg-stone-50 dark:bg-stone-950 p-4 text-center cursor-pointer">
                    <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <span className="text-xs text-stone-600 dark:text-stone-400 font-medium block">{formData.resume ? 'Replace document file' : 'Choose file option'}</span>
                  </div>
                  {formData.resume && <p className="text-xs text-red-800 dark:text-red-400 font-medium mt-1">Loaded: {formData.resume.name}</p>}
                </div>

                <div className="flex gap-3 pt-3 border-t border-stone-100 dark:border-stone-800">
                  <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 text-xs py-5 bg-transparent hover:bg-stone-50 dark:hover:bg-stone-800">Cancel</Button>
                  <Button type="submit" disabled={isSubmitting} className="flex-1 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:bg-stone-950 dark:hover:bg-stone-200 font-medium text-xs py-5 flex items-center justify-center gap-1.5"><Send className="h-3.5 w-3.5" />{isSubmitting ? 'Transmitting...' : 'Submit Data'}</Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  )
}