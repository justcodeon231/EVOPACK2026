"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { mockUsers } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"

type Lead = {
  id: string
  full_name: string
  email: string
  phone: string
  status: string
  created_at: string
  vehicle?: {
    brand: string
    model: string
    year: number
    price: number
  } | null
}

interface SalesDashboardClientProps {
  assignedLeads: Lead[]
  stats: {
    assignedCount: number
    closedCount: number
    pipelineValue: number
    closedValue: number
  }
}

export function SalesDashboardClient({ assignedLeads, stats }: SalesDashboardClientProps) {
  const currentUser = mockUsers[1] // Sales user

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
      case "in_discussion":
        return "bg-[#FF6B35]/10 text-[#FF6B35] hover:bg-[#FF6B35]/20"
      case "closed":
        return "bg-[#00D084]/10 text-[#00D084] hover:bg-[#00D084]/20"
      default:
        return "bg-muted text-muted-foreground"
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
                    <td className="p-3 sm:p-4">Assigned Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold">{stats.assignedCount}</td>
                    <td className="p-3 sm:p-4 text-right font-medium hidden sm:table-cell">
                      R {(stats.pipelineValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">Closed Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold text-[#00D084]">{stats.closedCount}</td>
                    <td className="p-3 sm:p-4 text-right font-medium hidden sm:table-cell">
                      R {(stats.closedValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4">Pipeline Value</td>
                    <td className="p-3 sm:p-4 text-right font-semibold">-</td>
                    <td className="p-3 sm:p-4 text-right font-semibold hidden sm:table-cell">
                      R {(stats.pipelineValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Assigned Leads Table */}
        <div className="space-y-4">
          <h2 className="text-xl font-medium">Assigned Leads</h2>
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 border-b border-border/50">
                    <tr>
                      <th className="text-left p-3 font-medium">Name</th>
                      <th className="text-left p-3 font-medium hidden md:table-cell">Vehicle</th>
                      <th className="text-left p-3 font-medium">Status</th>
                      <th className="text-right p-3 font-medium hidden lg:table-cell">Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {assignedLeads.map((lead) => (
                      <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="p-3 sm:p-4">
                          <div>
                            <p className="font-medium">{lead.full_name}</p>
                            <p className="text-xs text-muted-foreground">{lead.email}</p>
                            {lead.vehicle && (
                              <p className="text-xs text-muted-foreground md:hidden mt-0.5">
                                {lead.vehicle.brand} {lead.vehicle.model}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="p-3 sm:p-4 hidden md:table-cell">
                          {lead.vehicle && (
                            <div>
                              <p className="font-medium text-sm">
                                {lead.vehicle.brand} {lead.vehicle.model}
                              </p>
                              <p className="text-xs text-muted-foreground">{lead.vehicle.year}</p>
                            </div>
                          )}
                        </td>
                        <td className="p-3 sm:p-4">
                          <Badge className={getStatusColor(lead.status)}>
                            {lead.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </td>
                        <td className="p-3 sm:p-4 text-right hidden lg:table-cell">
                          {lead.vehicle && (
                            <p className="font-medium">R {lead.vehicle.price.toLocaleString()}</p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {assignedLeads.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">No leads assigned yet</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
