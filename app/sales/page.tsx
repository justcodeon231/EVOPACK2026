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

  return (
    <DashboardLayout currentUser={currentUser}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back, {currentUser.full_name}</p>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Assigned Leads</p>
              <p className="text-3xl font-bold">{assignedLeads.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Closed Leads</p>
              <p className="text-3xl font-bold text-[#00D084]">{closedLeads.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Pipeline Value</p>
              <p className="text-3xl font-bold">R {(pipelineValue / 1000000).toFixed(1)}M</p>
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
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border/50">
                      <td className="p-3">Assigned Leads</td>
                      <td className="p-3 text-right font-medium">{assignedLeads.length}</td>
                    </tr>
                    <tr className="border-t border-border/50">
                      <td className="p-3">Closed Leads</td>
                      <td className="p-3 text-right font-medium text-[#00D084]">{closedLeads.length}</td>
                    </tr>
                    <tr className="border-t border-border/50">
                      <td className="p-3">Pipeline Value</td>
                      <td className="p-3 text-right font-medium">R {(pipelineValue / 1000000).toFixed(1)}M</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardContent className="p-6">
            <h2 className="font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-2 text-sm">
              <a href="/sales/leads" className="block p-3 rounded-lg hover:bg-muted/50 transition-colors">
                <p className="font-medium">View Assigned Leads</p>
                <p className="text-xs text-muted-foreground">Manage your active leads and update statuses</p>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Leads */}
        <div className="space-y-4">
          <h2 className="text-xl font-medium">My Assigned Leads</h2>
          <div className="grid grid-cols-1 gap-4">
            {assignedLeads.map((lead) => {
              const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
              return (
                <Card key={lead.id} className="hover:border-accent/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-3 flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-lg">{lead.name}</h3>
                            <p className="text-sm text-muted-foreground">{vehicle?.model}</p>
                          </div>
                          <Badge className={getStatusColor(lead.status)}>{lead.status}</Badge>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Email: </span>
                            <span>{lead.email}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Phone: </span>
                            <span>{lead.phone}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Date: </span>
                            <span>{new Date(lead.date).toLocaleDateString()}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Value: </span>
                            <span className="font-medium">R {vehicle?.price.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Select value={lead.status} onValueChange={(value) => handleLeadStatusChange(lead.id, value)}>
                          <SelectTrigger className="w-[160px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="new">New</SelectItem>
                            <SelectItem value="in discussion">In Discussion</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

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
