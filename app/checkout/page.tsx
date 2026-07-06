'use client'

import { useState } from 'react'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function CheckoutPage() {
  const { state, dispatch } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [deliveryType, setDeliveryType] = useState<'pickup' | 'delivery'>('pickup')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
  })

  const subtotal = state.items.reduce((sum, item) => {
    const itemTotal = (item.price + item.customization.extras.reduce((e, ex) => e + ex.price, 0)) * item.customization.quantity
    return sum + itemTotal
  }, 0)

  const tax = subtotal * 0.08
  const deliveryFee = deliveryType === 'delivery' ? 3.99 : 0
  const total = subtotal + tax + deliveryFee

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate order processing
    setTimeout(() => {
      setIsSubmitting(false)
      setOrderPlaced(true)
      dispatch({ type: 'CLEAR_CART' })
    }, 2000)
  }

  if (orderPlaced) {
    return (
      <main className="bg-background min-h-screen">
        <Navigation />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-secondary mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-foreground mb-4">Order Placed Successfully!</h1>
            <p className="text-lg text-muted-foreground mb-6">
              Thank you for your order. We&apos;re preparing your food now!
            </p>

            <div className="bg-white rounded-lg border border-border p-6 mb-8">
              <div className="text-left space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Order Confirmation</p>
                  <p className="text-2xl font-bold text-foreground">#{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Amount</p>
                  <p className="text-2xl font-bold text-primary">${total.toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Time</p>
                  <p className="text-lg font-medium text-foreground">
                    {deliveryType === 'pickup' ? '20-30 minutes' : '30-45 minutes'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/">
                <Button className="bg-primary hover:bg-primary/90">
                  Back to Home
                </Button>
              </Link>
              <Link href="/menu">
                <Button variant="outline">
                  Order Again
                </Button>
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="bg-background min-h-screen">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/cart" className="flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Cart
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Contact Info */}
              <div className="bg-white rounded-lg border border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Contact Information</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Delivery Type */}
              <div className="bg-white rounded-lg border border-border p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Delivery Method</h2>

                <div className="space-y-3">
                  <label className="flex items-center gap-4 p-4 border border-border rounded-lg cursor-pointer hover:bg-background" style={{ borderColor: deliveryType === 'pickup' ? '#c41e3a' : undefined }}>
                    <input
                      type="radio"
                      checked={deliveryType === 'pickup'}
                      onChange={() => setDeliveryType('pickup')}
                      className="w-4 h-4"
                    />
                    <div>
                      <p className="font-medium text-foreground">Pickup</p>
                      <p className="text-sm text-muted-foreground">Pick up at our location</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-4 p-4 border border-border rounded-lg cursor-pointer hover:bg-background" style={{ borderColor: deliveryType === 'delivery' ? '#c41e3a' : undefined }}>
                    <input
                      type="radio"
                      checked={deliveryType === 'delivery'}
                      onChange={() => setDeliveryType('delivery')}
                      className="w-4 h-4"
                    />
                    <div>
                      <p className="font-medium text-foreground">Delivery</p>
                      <p className="text-sm text-muted-foreground">Delivered to your address</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Delivery Address (if delivery selected) */}
              {deliveryType === 'delivery' && (
                <div className="bg-white rounded-lg border border-border p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Delivery Address</h2>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required={deliveryType === 'delivery'}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                      placeholder="123 Main Street"
                    />

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          City *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required={deliveryType === 'delivery'}
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="New York"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          ZIP Code *
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleInputChange}
                          required={deliveryType === 'delivery'}
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="10001"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary hover:bg-primary/90 py-3 text-lg"
              >
                {isSubmitting ? 'Placing Order...' : 'Place Order'}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
              <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                {state.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-foreground">
                      {item.name} x {item.customization.quantity}
                    </span>
                    <span className="font-medium">
                      ${(
                        (item.price + item.customization.extras.reduce((e, ex) => e + ex.price, 0)) *
                        item.customization.quantity
                      ).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {deliveryType === 'delivery' && (
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-border pt-2 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
