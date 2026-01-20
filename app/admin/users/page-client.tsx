'use client'

import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import type { User } from '@/lib/types'
import { Shield, Users as UsersIcon } from 'lucide-react'

interface AdminUsersClientProps {
  currentUser: User
  users: User[]
}

export function AdminUsersClient({ currentUser, users }: AdminUsersClientProps) {
  return (
    <DashboardLayout currentUser={currentUser} pageTitle="Team Management" pageSubtext="View team members">
      <div className="space-y-6">
        {/* Information Alert */}
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            User creation is restricted to the Supabase backend for enhanced security. 
            To add new team members, access your Supabase project dashboard under Authentication → Users, 
            or contact your system administrator.
          </AlertDescription>
        </Alert>

        {/* Users List */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <UsersIcon className="h-5 w-5" />
                  Team Members ({users.length})
                </CardTitle>
                <CardDescription className="mt-1.5">
                  All registered users in the system
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-muted/50 border-b border-border/50">
                  <tr>
                    <th className="text-left p-3 font-medium">Name</th>
                    <th className="text-left p-3 font-medium">Email</th>
                    <th className="text-left p-3 font-medium">Role</th>
                    <th className="text-left p-3 font-medium">Status</th>
                    <th className="text-left p-3 font-medium">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b border-border/50">
                      <td className="p-3 font-medium">{user.full_name}</td>
                      <td className="p-3 text-muted-foreground">{user.email}</td>
                      <td className="p-3">
                        <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="capitalize">
                          {user.role}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Active
                        </Badge>
                      </td>
                      <td className="p-3 text-muted-foreground">
                        {new Date(user.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
