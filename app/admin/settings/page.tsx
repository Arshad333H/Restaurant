'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Save, Bell, Lock, Palette, Database } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    restaurantName: 'Flame & Spice',
    email: 'admin@flameandspice.com',
    phone: '(555) 123-4567',
    currency: 'USD',
    timezone: 'America/New_York',
    notificationsEmail: true,
    notificationsSMS: false,
    maintenanceMode: false,
  })

  const [isSaved, setIsSaved] = useState(false)

  const handleSave = () => {
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your restaurant settings</p>
      </div>

      {/* General Settings */}
      <Card className="p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Palette className="h-5 w-5" />
            General Settings
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Restaurant Name
              </label>
              <input
                type="text"
                value={settings.restaurantName}
                onChange={e => setSettings(prev => ({ ...prev, restaurantName: e.target.value }))}
                className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={e => setSettings(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  value={settings.phone}
                  onChange={e => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Currency
                </label>
                <select
                  value={settings.currency}
                  onChange={e => setSettings(prev => ({ ...prev, currency: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="USD">US Dollar (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                  <option value="GBP">British Pound (GBP)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Timezone
                </label>
                <select
                  value={settings.timezone}
                  onChange={e => setSettings(prev => ({ ...prev, timezone: e.target.value }))}
                  className="w-full px-3 py-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="America/New_York">Eastern Time (ET)</option>
                  <option value="America/Chicago">Central Time (CT)</option>
                  <option value="America/Denver">Mountain Time (MT)</option>
                  <option value="America/Los_Angeles">Pacific Time (PT)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </h2>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notificationsEmail}
                onChange={e => setSettings(prev => ({ ...prev, notificationsEmail: e.target.checked }))}
                className="w-4 h-4 rounded border-border"
              />
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-xs text-muted-foreground">Receive alerts via email</p>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notificationsSMS}
                onChange={e => setSettings(prev => ({ ...prev, notificationsSMS: e.target.checked }))}
                className="w-4 h-4 rounded border-border"
              />
              <div>
                <p className="font-medium text-foreground">SMS Notifications</p>
                <p className="text-xs text-muted-foreground">Receive alerts via text message</p>
              </div>
            </label>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Lock className="h-5 w-5" />
            Site Status
          </h2>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.maintenanceMode}
              onChange={e => setSettings(prev => ({ ...prev, maintenanceMode: e.target.checked }))}
              className="w-4 h-4 rounded border-border"
            />
            <div>
              <p className="font-medium text-foreground">Maintenance Mode</p>
              <p className="text-xs text-muted-foreground">
                {settings.maintenanceMode
                  ? 'Site is currently unavailable to customers'
                  : 'Site is currently available'}
              </p>
            </div>
          </label>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-6 border-red-200 bg-red-50">
        <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
          <Database className="h-5 w-5" />
          Danger Zone
        </h2>
        <p className="text-sm text-red-800 mb-4">
          These actions are irreversible. Please be careful.
        </p>
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start text-red-600 border-red-300">
            Export Database
          </Button>
          <Button variant="outline" className="w-full justify-start text-red-600 border-red-300">
            Clear All Data
          </Button>
        </div>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        {isSaved && (
          <div className="px-4 py-2 bg-green-100 text-green-800 rounded text-sm font-medium">
            ✓ Settings saved successfully
          </div>
        )}
        <Button onClick={handleSave} className="gap-2">
          <Save className="h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  )
}
