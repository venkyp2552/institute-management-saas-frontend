'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { Search, School, CheckCircle, XCircle, Edit, Eye } from 'lucide-react'

interface SchoolData {
  id: string
  name: string
  email: string
  phone: string
  address: string
  subscription_plan: string
  subscription_status: string
  created_at: string
  student_count?: number
}

export default function SchoolsPage() {
  const [schools, setSchools] = useState<SchoolData[]>([])
  const [filteredSchools, setFilteredSchools] = useState<SchoolData[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchSchools()
  }, [])

  useEffect(() => {
    let filtered = schools

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(school =>
        school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        school.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(school => school.subscription_status === statusFilter)
    }

    setFilteredSchools(filtered)
  }, [schools, searchTerm, statusFilter])

  const fetchSchools = async () => {
    try {
      const { data, error } = await supabase
        .from('schools')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Get student count for each school
      const schoolsWithCounts = await Promise.all(
        (data || []).map(async (school) => {
          const { count } = await supabase
            .from('students')
            .select('*', { count: 'exact', head: true })
            .eq('school_id', school.id)
            .eq('is_active', true)

          return {
            ...school,
            student_count: count || 0
          }
        })
      )

      setSchools(schoolsWithCounts)
    } catch (error) {
      console.error('Error fetching schools:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleSchoolStatus = async (schoolId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active'
    
    try {
      const { error } = await supabase
        .from('schools')
        .update({ subscription_status: newStatus })
        .eq('id', schoolId)

      if (error) throw error

      setSchools(schools.map(school => 
        school.id === schoolId 
          ? { ...school, subscription_status: newStatus }
          : school
      ))
    } catch (error) {
      console.error('Error updating school status:', error)
      alert('Failed to update school status')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold font-heading">Schools Management</h2>
          <p className="text-slate-600">Manage all registered schools and institutes</p>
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
        <h2 className="text-3xl font-bold font-heading">Schools Management</h2>
        <p className="text-slate-600">Manage all registered schools and institutes</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search schools by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Schools List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <School className="h-5 w-5 mr-2" />
            Schools ({filteredSchools.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredSchools.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-medium text-slate-600">School Name</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-600">Email</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-600">Plan</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-600">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-600">Students</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-600">Registered</th>
                    <th className="text-left py-3 px-4 font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSchools.map((school) => (
                    <tr key={school.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{school.name}</p>
                          {school.phone && (
                            <p className="text-sm text-slate-500">{school.phone}</p>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{school.email}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                          {school.subscription_plan}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => toggleSchoolStatus(school.id, school.subscription_status)}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            school.subscription_status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {school.subscription_status === 'active' ? (
                            <CheckCircle className="h-3 w-3 mr-1" />
                          ) : (
                            <XCircle className="h-3 w-3 mr-1" />
                          )}
                          {school.subscription_status}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-slate-600">{school.student_count}</td>
                      <td className="py-3 px-4 text-slate-600">
                        {new Date(school.created_at).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <School className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 mb-2">No schools found</h3>
              <p className="text-slate-500">
                {searchTerm || statusFilter !== 'all' 
                  ? 'No schools match your search criteria.' 
                  : 'No schools have registered yet.'}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{schools.length}</p>
              <p className="text-sm text-slate-600">Total Schools</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {schools.filter(s => s.subscription_status === 'active').length}
              </p>
              <p className="text-sm text-slate-600">Active Schools</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {schools.filter(s => s.subscription_plan === 'pro').length}
              </p>
              <p className="text-sm text-slate-600">Pro Subscribers</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-2xl font-bold">
                {schools.reduce((sum, school) => sum + (school.student_count || 0), 0)}
              </p>
              <p className="text-sm text-slate-600">Total Students</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}