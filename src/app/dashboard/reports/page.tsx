'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart3, Users, Calendar, TrendingUp, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ReportsPage() {
  const [reportData, setReportData] = useState({
    totalStudents: 0,
    totalBatches: 0,
    todayAttendance: 0,
    attendancePercentage: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchReportData()
  }, [])

  const fetchReportData = async () => {
    try {
      const response = await fetch('/api/dashboard/stats')
      const data = await response.json()

      if (response.ok) {
        setReportData(data.stats)
      }
    } catch (error) {
      console.error('Error fetching report data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold font-heading">Reports & Analytics</h2>
          <p className="text-slate-600">View insights about your institute</p>
        </div>
        <div className="animate-pulse"><div className="h-64 bg-slate-200 rounded-lg"></div></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-heading">Reports & Analytics</h2>
          <p className="text-slate-600">View insights about your institute</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />Export Report
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportData.totalStudents}</div>
            <p className="text-xs text-muted-foreground">Active enrolled students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportData.totalBatches}</div>
            <p className="text-xs text-muted-foreground">Active classes/batches</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Attendance</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportData.todayAttendance}</div>
            <p className="text-xs text-muted-foreground">Students present today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{reportData.attendancePercentage}%</div>
            <p className="text-xs text-muted-foreground">Today's attendance rate</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Summary Report</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900">Student Enrollment</h3>
              <p className="text-2xl font-bold text-blue-600">{reportData.totalStudents}</p>
              <p className="text-sm text-blue-700">Total active students</p>
            </div>

            <div className="text-center p-4 bg-green-50 rounded-lg">
              <h3 className="text-lg font-semibold text-green-900">Attendance Rate</h3>
              <p className="text-2xl font-bold text-green-600">{reportData.attendancePercentage}%</p>
              <p className="text-sm text-green-700">Today's attendance</p>
            </div>

            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-900">Active Batches</h3>
              <p className="text-2xl font-bold text-purple-600">{reportData.totalBatches}</p>
              <p className="text-sm text-purple-700">Running classes</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
