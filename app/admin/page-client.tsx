"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { mockUsers } from "@/lib/mock-data"
import { Activity } from "lucide-react"

type Lead = {
  id: string
  full_name: string
  email: string
  phone: string
  status: string
  source: string
  created_at: string
  vehicle?: {
    brand: string
    model: string
    price: number
  } | null
}

interface AdminDashboardClientProps {
  recentLeads: Lead[]
  stats: {
    totalLeads: number
    newLeads: number
    inDiscussionLeads: number
    closedLeads: number
    activeVehicles: number
    totalLeadsValue: number
    closedLeadsValue: number
  }
}

export function AdminDashboardClient({ recentLeads, stats }: AdminDashboardClientProps) {
  const currentUser = mockUsers[0]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-blue-500/10 text-blue-500'
      case 'in_discussion':
        return 'bg-[#FF6B35]/10 text-[#FF6B35]'
      case 'closed':
        return 'bg-gray-500/10 text-gray-500'
      default:
        return 'bg-muted'
    }
  }

  return (
    <DashboardLayout
      currentUser={currentUser}
      pageTitle="Dashboard"
      pageSubtext={`Welcome back, ${currentUser.full_name}`}
    >
      <div className="space-y-6">
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border/50">
                  <tr>
                    <th className="text-left p-3 sm:p-4 font-medium">Metric</th>
                    <th className="text-right p-3 sm:p-4 font-medium">Count</th>
                    <th className="text-right p-3 sm:p-4 font-medium hidden sm:table-cell">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">Total Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold">{stats.totalLeads}</td>
                    <td className="p-3 sm:p-4 text-right font-medium hidden sm:table-cell">
                      R {(stats.totalLeadsValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">New Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold text-blue-500">{stats.newLeads}</td>
                    <td className="p-3 sm:p-4 text-right hidden sm:table-cell">-</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">Active Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold text-[#FF6B35]">{stats.inDiscussionLeads}</td>
                    <td className="p-3 sm:p-4 text-right hidden sm:table-cell">-</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">Closed Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold text-[#00D084]">{stats.closedLeads}</td>
                    <td className="p-3 sm:p-4 text-right font-medium hidden sm:table-cell">
                      R {(stats.closedLeadsValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">Total Pipeline Value</td>
                    <td className="p-3 sm:p-4 text-right font-semibold">-</td>
                    <td className="p-3 sm:p-4 text-right font-semibold hidden sm:table-cell">
                      R {(stats.totalLeadsValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4">Closed Revenue</td>
                    <td className="p-3 sm:p-4 text-right font-semibold">-</td>
                    <td className="p-3 sm:p-4 text-right font-semibold text-[#00D084] hidden sm:table-cell">
                      R {(stats.closedLeadsValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Leads */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-semibold flex items-center gap-2 mb-4">
              <Activity className="h-5 w-5" />
              5 Most Recent Leads
            </h2>
            <div className="space-y-4">
              {recentLeads.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">No leads yet</p>
              ) : (
                recentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-start gap-4 pb-4 border-b border-border/50 last:border-0 last:pb-0"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium">{lead.full_name}</p>
                      <p className="text-sm text-muted-foreground">{lead.email}</p>
                      {lead.vehicle && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {lead.vehicle.brand} {lead.vehicle.model} - R {lead.vehicle.price.toLocaleString()}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <Badge className={getStatusColor(lead.status)}>
                        {lead.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <p className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(lead.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
