"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { mockUsers, mockLeads, mockVehicles } from "@/lib/mock-data"
import { Activity } from "lucide-react"

export default function AdminOverview() {
  const currentUser = mockUsers[0] // Admin user

  const totalLeads = mockLeads.length
  const newLeads = mockLeads.filter((l) => l.status === "new").length
  const inDiscussionLeads = mockLeads.filter((l) => l.status === "in_discussion").length
  const closedLeads = mockLeads.filter((l) => l.status === "closed").length
  const activeVehicles = mockVehicles.filter((v) => v.availability_status === "Available").length

  const totalLeadsValue = mockLeads.reduce((sum, lead) => {
    const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
    return sum + (vehicle?.price || 0)
  }, 0)

  const recentActivity = [
    { action: "New lead", description: "John Smith requested viewing", time: "2 hours ago" },
    { action: "Status update", description: "Sarah Johnson moved to In Discussion", time: "4 hours ago" },
    { action: "Vehicle added", description: "BMW M4 2024 added to inventory", time: "1 day ago" },
    { action: "Deal closed", description: "Emma Wilson finalized purchase", time: "2 days ago" },
  ]

  return (
    <DashboardLayout currentUser={currentUser}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {currentUser.full_name}</p>
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Leads</p>
              <p className="text-3xl font-bold">{totalLeads}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">New Leads</p>
              <p className="text-3xl font-bold text-blue-500">{newLeads}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Closed Leads</p>
              <p className="text-3xl font-bold text-[#00D084]">{closedLeads}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Active Vehicles</p>
              <p className="text-3xl font-bold">{activeVehicles}</p>
            </CardContent>
          </Card>
        </div>

        <div className="md:hidden">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-3 font-medium">Metric</th>
                      <th className="text-right p-3 font-medium">Count</th>
                      <th className="text-right p-3 font-medium">Value (ZAR)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border/50">
                      <td className="p-3">Total Leads</td>
                      <td className="p-3 text-right font-medium">{totalLeads}</td>
                      <td className="p-3 text-right">R {(totalLeadsValue / 1000000).toFixed(1)}M</td>
                    </tr>
                    <tr className="border-t border-border/50">
                      <td className="p-3">New Leads</td>
                      <td className="p-3 text-right font-medium text-blue-500">{newLeads}</td>
                      <td className="p-3 text-right">-</td>
                    </tr>
                    <tr className="border-t border-border/50">
                      <td className="p-3">In Discussion</td>
                      <td className="p-3 text-right font-medium text-[#FF6B35]">{inDiscussionLeads}</td>
                      <td className="p-3 text-right">-</td>
                    </tr>
                    <tr className="border-t border-border/50">
                      <td className="p-3">Closed Leads</td>
                      <td className="p-3 text-right font-medium text-[#00D084]">{closedLeads}</td>
                      <td className="p-3 text-right">-</td>
                    </tr>
                    <tr className="border-t border-border/50">
                      <td className="p-3">Active Vehicles</td>
                      <td className="p-3 text-right font-medium">{activeVehicles}</td>
                      <td className="p-3 text-right">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-semibold flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5" />
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 pb-4 border-b border-border/50 last:border-0 last:pb-0"
                >
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                  </div>
                  <p className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
