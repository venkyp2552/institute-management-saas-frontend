'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { School, Users, CheckCircle, XCircle, TrendingUp } from 'lucide-react'

interface PlatformStats {
  totalSchools: number
  activeSchools: number
  inactiveSchools: number
  totalStudents: number
  recentSchools: any[]
}

export default function PlatformAdminPage() {
  const [stats, setStats] = useState<PlatformStats>({
    totalSchools: 0,
    activeSchools: 0,
    inactiveSchools: 0,
    totalStudents: 0,
    recentSchools: []
  })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchPlatformStats()
  }, [])

  const fetchPlatformStats = async () => {
    try {
      // Get total schools
      const { count: totalSchools } = await supabase
        .from('schools')
        .select('*', { count: 'exact', head: true })

      // Get active schools
      const { count: activeSchools } = await supabase
        .from('schools')
        .select('*', { count: 'exact', head: true })
        .eq('subscription_status', 'active')

      // Get inactive schools
      const { count: inactiveSchools } = await supabase
        .from('schools')
        .select('*', { count: 'exact', head: true })
        .eq('subscription_status', 'inactive')

      // Get total students across all schools
      const { count: totalStudents } = await supabase
        .from('students')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true)

      // Get recent schools
      const { data: recentSchools } = await supabase
        .from('schools')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5)

      setStats({
        totalSchools: totalSchools || 0,
        activeSchools: activeSchools || 0,
        inactiveSchools: inactiveSchools || 0,
        totalStudents: totalStudents || 0,
        recentSchools: recentSchools || []
      })
    } catch (error) {
      console.error('Error fetching platform stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold font-heading">Platform Overview</h2>
          <p className="text-slate-600">Monitor all schools and platform activity</p>
        </div>
        <div className="animate-pulse">
          <div className="h-64 bg-slate-200 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold font-heading">Platform Overview</h2>
        <p className="text-slate-600">Monitor all schools and platform activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Schools</CardTitle>
            <School className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSchools}</div>
            <p className="text-xs text-muted-foreground">
              Registered institutes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Schools</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.activeSchools}</div>
            <p className="text-xs text-muted-foreground">
              With active subscriptions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactive Schools</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.inactiveSchools}</div>
            <p className="text-xs text-muted-foreground">
              Pending activation
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              Across all schools
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Schools */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent School Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            {stats.recentSchools.length > 0 ? (
              <div className="space-y-4">
                {stats.recentSchools.map((school) => (
                  <div key={school.id} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                    <div>
                      <h4 className="font-medium">{school.name}</h4>
                      <p className="text-sm text-slate-500">{school.email}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(school.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        school.subscription_status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {school.subscription_status}
                      </span>
                      <p className="text-xs text-slate-500 mt-1 capitalize">
                        {school.subscription_plan} plan
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm">No schools registered yet</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Platform Metrics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Activation Rate</span>
                <span className="text-sm text-slate-600">
                  {stats.totalSchools > 0 
                    ? Math.round((stats.activeSchools / stats.totalSchools) * 100)
                    : 0}%
                </span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Avg Students per School</span>
                <span className="text-sm text-slate-600">
                  {stats.activeSchools > 0 
                    ? Math.round(stats.totalStudents / stats.activeSchools)
                    : 0}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Growth Trend</span>
                <div className="flex items-center text-green-600">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="text-sm">+12% this month</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}