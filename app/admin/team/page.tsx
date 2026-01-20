"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { mockUsers, mockLeads, mockVehicles } from "@/lib/mock-data"
import type { User } from "@/lib/types"
import { Search } from "lucide-react"
import { Suspense } from "react"
import Loading from "./loading"

export default function TeamManagement() {
  const currentUser = mockUsers[0]
  const [selectedSalesperson, setSelectedSalesperson] = useState<User | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const salesTeam = mockUsers.filter((u) => u.role === "sales")
  
  const filteredTeam = salesTeam.filter((member) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        member.full_name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query)
      )
    }
    return true
  })

  const getMetrics = (salesId: string) => {
    const assignedLeads = mockLeads.filter((l) => l.assigned_sales_id === salesId)
    const closedDeals = assignedLeads.filter((l) => l.status === "closed")
    const pipelineValue = assignedLeads.reduce((sum, lead) => {
      const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
      return sum + (vehicle?.price || 0)
    }, 0)

    return {
      activeLeads: assignedLeads.filter((l) => l.status !== "closed").length,
      closedDeals: closedDeals.length,
      pipelineValue,
      totalRevenue: closedDeals.reduce((sum, lead) => {
        const vehicle = mockVehicles.find((v) => v.id === lead.vehicle_id)
        return sum + (vehicle?.price || 0)
      }, 0),
    }
  }

  return (
    <Suspense fallback={<Loading />}>
      <DashboardLayout
        currentUser={currentUser}
        pageTitle="Team Management"
        pageSubtext={`${filteredTeam.length} of ${salesTeam.length} sales team members`}
      >
        <div className="space-y-6">
          <Card>
            <CardContent className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 border-b border-border/50">
                    <tr>
                      <th className="text-left p-3 font-medium">Name</th>
                      <th className="text-right p-3 font-medium">Active Leads</th>
                      <th className="text-right p-3 font-medium hidden md:table-cell">Closed Deals</th>
                      <th className="text-right p-3 font-medium hidden lg:table-cell">Pipeline Value</th>
                      <th className="text-right p-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTeam.map((salesperson) => {
                      const metrics = getMetrics(salesperson.id)
                      return (
                        <tr
                          key={salesperson.id}
                          className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                        >
                          <td className="p-3 sm:p-4">
                            <div>
                              <p className="font-medium">{salesperson.full_name}</p>
                              <p className="text-xs text-muted-foreground">{salesperson.email}</p>
                            </div>
                          </td>
                          <td className="p-3 sm:p-4 text-right font-medium">{metrics.activeLeads}</td>
                          <td className="p-3 sm:p-4 text-right font-medium text-[#00D084] hidden md:table-cell">
                            {metrics.closedDeals}
                          </td>
                          <td className="p-3 sm:p-4 text-right hidden lg:table-cell">
                            <p className="font-medium">R {(metrics.pipelineValue / 1000000).toFixed(1)}M</p>
                          </td>
                          <td className="p-3 sm:p-4 text-right">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                setSelectedSalesperson(salesperson)
                                setDetailOpen(true)
                              }}
                            >
                              View
                            </Button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          
          {filteredTeam.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-muted-foreground">No team members match your search</p>
              </CardContent>
            </Card>
          )}

          <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Salesperson Details</DialogTitle>
              </DialogHeader>
              {selectedSalesperson &&
                (() => {
                  const metrics = getMetrics(selectedSalesperson.id)
                  const assignedLeads = mockLeads.filter((l) => l.assigned_sales_id === selectedSalesperson.id)
                  const closedDeals = assignedLeads.filter((l) => l.status === "closed")

                  return (
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-semibold text-lg">{selectedSalesperson.full_name}</h3>
                        <p className="text-sm text-muted-foreground">{selectedSalesperson.email}</p>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Card>
                          <CardContent className="p-4">
                            <p className="text-xs text-muted-foreground mb-1">Active Leads</p>
                            <p className="text-2xl font-bold">{metrics.activeLeads}</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="p-4">
                            <p className="text-xs text-muted-foreground mb-1">Closed Deals</p>
                            <p className="text-2xl font-bold text-[#00D084]">{metrics.closedDeals}</p>
                          </CardContent>
                        </Card>
                        <Card className="md:col-span-2">
                          <CardContent className="p-4">
                            <p className="text-xs text-muted-foreground mb-1">Total Revenue</p>
                            <p className="text-2xl font-bold">R {(metrics.totalRevenue / 1000000).toFixed(1)}M</p>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-medium">Assigned Leads ({assignedLeads.length})</h4>
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {assignedLeads.map((lead) => {
                            const vehicle = lead.vehicle_id ? mockVehicles.find((v) => v.id === lead.vehicle_id) : null
                            return (
                              <Card key={lead.id} className="bg-muted/20">
                                <CardContent className="p-3">
                                  <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                      <p className="text-sm font-medium">{lead.full_name}</p>
                                      {vehicle && (
                                        <p className="text-xs text-muted-foreground">
                                          {vehicle.brand} {vehicle.model}
                                        </p>
                                      )}
                                    </div>
                                    <Badge
                                      className="text-xs"
                                      variant={lead.status === "closed" ? "default" : "secondary"}
                                    >
                                      {lead.status}
                                    </Badge>
                                  </div>
                                </CardContent>
                              </Card>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )
                })()}
            </DialogContent>
          </Dialog>
        </div>
      </DashboardLayout>
    </Suspense>
  )
}
