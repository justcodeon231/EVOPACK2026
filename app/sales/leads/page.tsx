"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { mockUsers, mockLeads, mockVehicles, mockFinanceRequests } from "@/lib/mock-data"
import type { Lead, LeadStatus } from "@/lib/types"
import { Search, Filter, X } from "lucide-react"

export default function SalesLeads() {
  const currentUser = mockUsers[1] // Sales user (Michael Chen)
  const [leads, setLeads] = useState(mockLeads.filter((l) => l.assigned_sales_id === currentUser.id))
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "all">("all")

  const filteredLeads = leads.filter((lead) => {
    if (statusFilter !== "all" && lead.status !== statusFilter) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        lead.full_name.toLowerCase().includes(query) ||
        lead.email.toLowerCase().includes(query) ||
        lead.phone.includes(query)
      )
    }
    return true
  })

  const handleStatusChange = (leadId: string, newStatus: LeadStatus) => {
    setLeads(leads.map((lead) => (lead.id === leadId ? { ...lead, status: newStatus } : lead)))
  }

  const getStatusColor = (status: LeadStatus) => {
    switch (status) {
      case "new":
        return "bg-blue-500/10 text-blue-500"
      case "in_discussion":
        return "bg-[#FF6B35]/10 text-[#FF6B35]"
      case "closed":
        return "bg-[#00D084]/10 text-[#00D084]"
    }
  }

  const getLeadTypeLabel = (type: string) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <DashboardLayout currentUser={currentUser}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Assigned Leads</h1>
          <p className="text-muted-foreground mt-1">
            {filteredLeads.length} of {leads.length} leads
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as LeadStatus | "all")}>
                <SelectTrigger className="w-full sm:w-[200px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="in_discussion">In Discussion</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              {(statusFilter !== "all" || searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setStatusFilter("all")
                    setSearchQuery("")
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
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
                    <th className="text-left p-3 font-medium hidden md:table-cell">Contact</th>
                    <th className="text-left p-3 font-medium hidden lg:table-cell">Type</th>
                    <th className="text-left p-3 font-medium">Status</th>
                    <th className="text-left p-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => {
                    const vehicle = lead.vehicle_id ? mockVehicles.find((v) => v.id === lead.vehicle_id) : null

                    return (
                      <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="p-3">
                          <div>
                            <p className="font-medium">{lead.full_name}</p>
                            <p className="text-xs text-muted-foreground md:hidden">{lead.email}</p>
                            {vehicle && (
                              <p className="text-xs text-muted-foreground">
                                {vehicle.brand} {vehicle.model}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="p-3 hidden md:table-cell">
                          <div>
                            <p className="text-xs">{lead.email}</p>
                            <p className="text-xs text-muted-foreground">{lead.phone}</p>
                          </div>
                        </td>
                        <td className="p-3 hidden lg:table-cell">
                          <Badge variant="outline" className="text-xs">
                            {getLeadTypeLabel(lead.lead_type)}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge className={getStatusColor(lead.status)}>
                            {lead.status.replace("_", " ").toUpperCase()}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedLead(lead)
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

        {filteredLeads.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No leads match your filters</p>
            </CardContent>
          </Card>
        )}

        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Lead Details</DialogTitle>
            </DialogHeader>
            {selectedLead && (
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-lg">{selectedLead.full_name}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Email</p>
                      <p>{selectedLead.email}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Phone</p>
                      <p>{selectedLead.phone}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Lead Type</p>
                      <p>{getLeadTypeLabel(selectedLead.lead_type)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Created</p>
                      <p>{new Date(selectedLead.created_at).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>

                {selectedLead.additional_info && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Additional Information</p>
                    <p className="text-sm text-muted-foreground">{selectedLead.additional_info}</p>
                  </div>
                )}

                {selectedLead.vehicle_id &&
                  (() => {
                    const vehicle = mockVehicles.find((v) => v.id === selectedLead.vehicle_id)
                    return vehicle ? (
                      <Card className="bg-accent/5">
                        <CardContent className="p-4">
                          <p className="text-sm font-medium mb-2">Vehicle of Interest</p>
                          <p className="font-semibold">
                            {vehicle.brand} {vehicle.model} ({vehicle.year})
                          </p>
                          <p className="text-sm text-muted-foreground">R {vehicle.price.toLocaleString()}</p>
                        </CardContent>
                      </Card>
                    ) : null
                  })()}

                {(() => {
                  const financeRequest = mockFinanceRequests.find((fr) => fr.lead_id === selectedLead.id)
                  return financeRequest ? (
                    <Card className="bg-accent/5">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium mb-3">Finance Request</p>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-muted-foreground">Vehicle Price</p>
                            <p>R {financeRequest.vehicle_price.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Deposit</p>
                            <p>R {financeRequest.deposit.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Term</p>
                            <p>{financeRequest.term_months} months</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Est. Monthly</p>
                            <p className="font-medium">R {financeRequest.estimated_monthly_payment.toLocaleString()}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ) : null
                })()}

                <div className="space-y-3 pt-4 border-t border-border/50">
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Update Status</p>
                    <Select
                      value={selectedLead.status}
                      onValueChange={(v) => handleStatusChange(selectedLead.id, v as LeadStatus)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="in_discussion">In Discussion</SelectItem>
                        <SelectItem value="closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
