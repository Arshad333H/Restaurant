'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BarChart3, Menu, Settings, LogOut, X, Utensils, Layers, Tag, Gift } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

const ADMIN_ROUTES = [
  { label: 'Dashboard', href: '/admin', icon: BarChart3 },
  { label: 'Menu Items', href: '/admin/menu', icon: Utensils },
  { label: 'Ingredients', href: '/admin/ingredients', icon: Layers },
  { label: 'Categories', href: '/admin/categories', icon: Tag },
  { label: 'Offers', href: '/admin/offers', icon: Gift },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-background border border-border rounded"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static left-0 top-0 h-screen w-64 bg-background border-r border-border flex flex-col z-40 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-border">
          <h1 className="text-xl font-bold text-foreground">ADMIN PANEL</h1>
          <p className="text-sm text-muted-foreground mt-1">Flame & Spice</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {ADMIN_ROUTES.map(route => {
            const Icon = route.icon
            const isActive = pathname === route.href
            return (
              <Link key={route.href} href={route.href}>
                <button
                  onClick={() => setIsOpen(false)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-medium transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {route.label}
                </button>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2">
          <div className="px-4 py-2 text-sm">
            <p className="text-muted-foreground">Logged in as</p>
            <p className="font-medium text-foreground">Admin User</p>
          </div>
          <Link href="/">
            <Button variant="outline" className="w-full justify-start" size="sm">
              <LogOut className="h-4 w-4 mr-2" />
              Back to Site
            </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30 mt-16"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
