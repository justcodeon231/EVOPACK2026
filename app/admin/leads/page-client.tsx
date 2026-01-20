'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Search, Filter, X } from 'lucide-react'
import { updateLeadStatus, deleteLead, assignLead } from '@/app/actions/leads'
import { getSalespeople } from '@/app/actions/users'
import { mockUsers } from '@/lib/mock-data'

type Lead = {
  id: string
  full_name: string
  email: string
  phone: string
  additional_info: string
  source: string
  lead_type: string
  status: string
  vehicle_id: string | null
  created_at: string
  updated_at: string
  vehicle?: {
    id: string
    brand: string
    model: string
    year: number
    price: number
  } | null
}

interface AdminLeadsClientProps {
  initialLeads: Lead[]
}

export function AdminLeadsClient({ initialLeads }: AdminLeadsClientProps) {
  const currentUser = mockUsers[0]
  const [leads, setLeads] = useState<Lead[]>(initialLeads)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)
  const [salespeople, setSalespeople] = useState<Array<{ id: string; full_name: string; email: string }>>([])

  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [sourceFilter, setSourceFilter] = useState<string>('all')

  useEffect(() => {
    const fetchSalespeople = async () => {
      const result = await getSalespeople()
      if (result.success && result.data) {
        setSalespeople(result.data)
      }
    }
    fetchSalespeople()
  }, [])

  const filteredLeads = leads.filter((lead) => {
    if (statusFilter !== 'all' && lead.status !== statusFilter) return false
    if (sourceFilter !== 'all' && lead.source !== sourceFilter) return false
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

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    const result = await updateLeadStatus(leadId, newStatus)
    if (result.success) {
      setLeads(
        leads.map((lead) =>
          lead.id === leadId ? { ...lead, status: newStatus } : lead
        )
      )
      if (selectedLead?.id === leadId) {
        setSelectedLead({ ...selectedLead, status: newStatus })
      }
    }
  }

  const handleAssignLead = async (leadId: string, salesPersonId: string) => {
    console.log('[v0] Assigning lead:', leadId, 'to:', salesPersonId)
    const result = await assignLead(leadId, salesPersonId)
    if (result.success) {
      console.log('[v0] Lead assigned successfully')
      // Refresh leads would be ideal, but we'll just show success message
      alert('Lead assigned successfully!')
    } else {
      console.error('[v0] Failed to assign lead:', result.error)
      alert('Failed to assign lead: ' + result.error)
    }
  }

  const handleDeleteLead = async (leadId: string) => {
    const result = await deleteLead(leadId)
    if (result.success) {
      setLeads(leads.filter((lead) => lead.id !== leadId))
      setDetailOpen(false)
    }
  }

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

  const getSourceLabel = (source: string) => {
    return source
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  return (
    <DashboardLayout
      currentUser={currentUser}
      pageTitle="Leads Management"
      pageSubtext={`${filteredLeads.length} of ${leads.length} leads`}
    >
      <div className="space-y-6">
        <Card>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div className="grid grid-cols-2 gap-2 flex-1">
                  <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v)}>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="new">New</SelectItem>
                      <SelectItem value="in_discussion">In Discussion</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={sourceFilter} onValueChange={(v) => setSourceFilter(v)}>
                    <SelectTrigger className="h-9">
                      <SelectValue placeholder="Source" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sources</SelectItem>
                      <SelectItem value="hero_cta">Hero CTA</SelectItem>
                      <SelectItem value="footer_private_viewing">Footer</SelectItem>
                      <SelectItem value="vehicle_page">Vehicle</SelectItem>
                      <SelectItem value="finance_page">Finance</SelectItem>
                      <SelectItem value="lifestyle_page">Lifestyle</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {(statusFilter !== 'all' || sourceFilter !== 'all' || searchQuery) && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 flex-shrink-0"
                    onClick={() => {
                      setStatusFilter('all')
                      setSourceFilter('all')
                      setSearchQuery('')
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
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
                    <th className="text-left p-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => {
                        setSelectedLead(lead)
                        setDetailOpen(true)
                      }}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer"
                    >
                      <td className="p-3 sm:p-4">
                        <div>
                          <p className="font-medium">{lead.full_name}</p>
                          <p className="text-xs text-muted-foreground">{lead.email}</p>
                          {lead.vehicle && (
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {lead.vehicle.brand} {lead.vehicle.model}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="p-3 sm:p-4">
                        <Badge className={getStatusColor(lead.status)}>
                          {lead.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </td>
                    </tr>
                  ))}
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

        {/* Lead Detail Dialog */}
        <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Lead Details</DialogTitle>
            </DialogHeader>
            {selectedLead && (
              <div className="space-y-6">
                {/* Contact Info */}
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
                      <p className="text-muted-foreground">Source</p>
                      <p>{getSourceLabel(selectedLead.source)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Created</p>
                      <p>{new Date(selectedLead.created_at).toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                {/* Message */}
                {selectedLead.additional_info && (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Additional Info</p>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {selectedLead.additional_info}
                    </p>
                  </div>
                )}

                {/* Vehicle Info */}
                {selectedLead.vehicle && (
                  <Card className="bg-accent/5">
                    <CardContent className="p-4">
                      <p className="text-sm font-medium mb-2">Linked Vehicle</p>
                      <p className="font-semibold">
                        {selectedLead.vehicle.brand} {selectedLead.vehicle.model} (
                        {selectedLead.vehicle.year})
                      </p>
                      <p className="text-sm text-muted-foreground">
                        R {selectedLead.vehicle.price.toLocaleString()}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* Admin Actions */}
                <div className="space-y-3 pt-4 border-t border-border/50">
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Status</p>
                    <Select
                      value={selectedLead.status}
                      onValueChange={(v) => handleStatusChange(selectedLead.id, v)}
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

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Assign to Salesperson</p>
                    <Select
                      onValueChange={(v) => handleAssignLead(selectedLead.id, v)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select salesperson..." />
                      </SelectTrigger>
                      <SelectContent>
                        {salespeople.map((person) => (
                          <SelectItem key={person.id} value={person.id}>
                            {person.full_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteLead(selectedLead.id)}
                  >
                    Delete Lead
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}
