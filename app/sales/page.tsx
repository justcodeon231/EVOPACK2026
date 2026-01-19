"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { mockUsers, mockLeads, mockVehicles } from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function SalesOverview() {
  const currentUser = mockUsers[1] // Sales user (Michael Chen)

  const assignedLeads = mockLeads.filter((l) => l.assigned_sales_id === currentUser.id)
  const closedLeads = assignedLeads.filter((l) => l.status === "closed")
  const pipelineValue = assignedLeads.reduce((sum, lead) => {
    const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
    return sum + (vehicle?.price || 0)
  }, 0)

  const handleLeadStatusChange = (leadId: number, newStatus: string) => {
    // Assuming mockLeads is mutable for simplicity
    mockLeads.forEach((lead) => {
      if (lead.id === leadId) {
        lead.status = newStatus
      }
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-500/10 text-blue-500 hover:bg-blue-500/20"
      case "in discussion":
        return "bg-[#FF6B35]/10 text-[#FF6B35] hover:bg-[#FF6B35]/20"
      case "closed":
        return "bg-[#00D084]/10 text-[#00D084] hover:bg-[#00D084]/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const closedLeadsValue = closedLeads.reduce((sum, lead) => {
    const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
    return sum + (vehicle?.price || 0)
  }, 0)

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
                    <td className="p-3 sm:p-4 text-right font-semibold">{assignedLeads.length}</td>
                    <td className="p-3 sm:p-4 text-right font-medium hidden sm:table-cell">
                      R {(pipelineValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-3 sm:p-4">Closed Leads</td>
                    <td className="p-3 sm:p-4 text-right font-semibold text-[#00D084]">{closedLeads.length}</td>
                    <td className="p-3 sm:p-4 text-right font-medium hidden sm:table-cell">
                      R {(closedLeadsValue / 1000000).toFixed(1)}M
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3 sm:p-4">Pipeline Value</td>
                    <td className="p-3 sm:p-4 text-right font-semibold">-</td>
                    <td className="p-3 sm:p-4 text-right font-semibold hidden sm:table-cell">
                      R {(pipelineValue / 1000000).toFixed(1)}M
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
                    {assignedLeads.map((lead) => {
                      const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
                      return (
                        <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                          <td className="p-3 sm:p-4">
                            <div>
                              <p className="font-medium">{lead.full_name}</p>
                              <p className="text-xs text-muted-foreground">{lead.email}</p>
                              {vehicle && (
                                <p className="text-xs text-muted-foreground md:hidden mt-0.5">
                                  {vehicle.brand} {vehicle.model}
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="p-3 sm:p-4 hidden md:table-cell">
                            {vehicle && (
                              <div>
                                <p className="font-medium text-sm">
                                  {vehicle.brand} {vehicle.model}
                                </p>
                                <p className="text-xs text-muted-foreground">{vehicle.year}</p>
                              </div>
                            )}
                          </td>
                          <td className="p-3 sm:p-4">
                            <Badge className={getStatusColor(lead.status)}>
                              {lead.status.replace('_', ' ').toUpperCase()}
                            </Badge>
                          </td>
                          <td className="p-3 sm:p-4 text-right hidden lg:table-cell">
                            <p className="font-medium">R {vehicle?.price.toLocaleString()}</p>
                          </td>
                        </tr>
                      )
                    })}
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
