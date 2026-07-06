'use client'

import { useAdmin } from '@/context/AdminContext'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Utensils, Gift, ShoppingCart, TrendingUp, Clock } from 'lucide-react'

export default function AdminDashboard() {
  const { stats, activityLog } = useAdmin()

  const StatCard = ({
    label,
    value,
    icon: Icon,
    color,
  }: {
    label: string
    value: string | number
    icon: React.ReactNode
    color: string
  }) => (
    <Card className="p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{label}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className={`p-3 rounded ${color}`}>{Icon}</div>
      </div>
    </Card>
  )

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your restaurant management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Menu Items"
          value={stats.totalMenuItems}
          icon={<Utensils className="h-6 w-6 text-primary" />}
          color="bg-primary/10"
        />
        <StatCard
          label="Active Offers"
          value={stats.activeOffers}
          icon={<Gift className="h-6 w-6 text-secondary" />}
          color="bg-secondary/10"
        />
        <StatCard
          label="Orders Today"
          value={stats.ordersToday}
          icon={<ShoppingCart className="h-6 w-6 text-blue-600" />}
          color="bg-blue-100"
        />
        <StatCard
          label="Total Revenue"
          value={`$${stats.totalRevenue.toFixed(2)}`}
          icon={<TrendingUp className="h-6 w-6 text-green-600" />}
          color="bg-green-100"
        />
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Activity
          </h2>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </div>

        <Card>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activityLog.slice(0, 10).map(log => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.action}</TableCell>
                    <TableCell className="text-muted-foreground">{log.description}</TableCell>
                    <TableCell>{log.user}</TableCell>
                    <TableCell>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded ${
                          log.type === 'create'
                            ? 'bg-green-100 text-green-800'
                            : log.type === 'update'
                            ? 'bg-blue-100 text-blue-800'
                            : log.type === 'delete'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {log.type}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {log.timestamp.toLocaleTimeString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </div>
    </div>
  )
}
