'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Users, Check, X, Save } from 'lucide-react'
import { toast } from 'sonner'

interface Student {
  id: string
  student_id: string
  full_name: string
  batch_id: string
}

interface Batch {
  id: string
  name: string
}

interface AttendanceRecord {
  student_id: string
  status: 'present' | 'absent'
  notes?: string
}

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [selectedBatch, setSelectedBatch] = useState('')
  const [batches, setBatches] = useState<Batch[]>([])
  const [students, setStudents] = useState<Student[]>([])
  const [attendance, setAttendance] = useState<Record<string, AttendanceRecord>>({})
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchBatches()
  }, [])

  useEffect(() => {
    if (selectedBatch) {
      fetchStudents()
      fetchExistingAttendance()
    }
  }, [selectedBatch, selectedDate])

  const fetchBatches = async () => {
    try {
      const response = await fetch('/api/dashboard/batches')
      const data = await response.json()

      if (response.ok) {
        setBatches(data.batches || [])
        if (data.batches && data.batches.length > 0) {
          setSelectedBatch(data.batches[0].id)
        }
      }
    } catch (error) {
      console.error('Error fetching batches:', error)
    }
  }

  const fetchStudents = async () => {
    if (!selectedBatch) return

    setLoading(true)
    try {
      const response = await fetch(`/api/dashboard/students?batch=${selectedBatch}`)
      const data = await response.json()

      if (response.ok) {
        const activeStudents = (data.students || []).filter((s: any) => s.is_active)
        setStudents(activeStudents)
        
        const initialAttendance: Record<string, AttendanceRecord> = {}
        activeStudents.forEach((student: Student) => {
          initialAttendance[student.id] = {
            student_id: student.id,
            status: 'present'
          }
        })
        setAttendance(initialAttendance)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchExistingAttendance = async () => {
    if (!selectedBatch || !selectedDate) return

    try {
      const response = await fetch(`/api/dashboard/attendance?batch=${selectedBatch}&date=${selectedDate}`)
      const data = await response.json()

      if (response.ok && data.attendance) {
        const attendanceRecords: Record<string, AttendanceRecord> = {}
        data.attendance.forEach((record: any) => {
          attendanceRecords[record.student_id] = {
            student_id: record.student_id,
            status: record.status,
            notes: record.notes
          }
        })
        
        setAttendance(prev => ({
          ...prev,
          ...attendanceRecords
        }))
      }
    } catch (error) {
      console.error('Error fetching existing attendance:', error)
    }
  }

  const updateAttendanceStatus = (studentId: string, status: 'present' | 'absent') => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], status }
    }))
  }

  const updateAttendanceNotes = (studentId: string, notes: string) => {
    setAttendance(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], notes }
    }))
  }

  const saveAttendance = async () => {
    setSaving(true)
    try {
      const records = Object.values(attendance)
      
      const response = await fetch('/api/dashboard/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          batch_id: selectedBatch,
          date: selectedDate,
          records
        })
      })

      if (response.ok) {
        toast.success('Attendance saved successfully!')
      } else {
        toast.error('Failed to save attendance')
      }
    } catch (error) {
      console.error('Error saving attendance:', error)
      toast.error('Failed to save attendance')
    } finally {
      setSaving(false)
    }
  }

  const markAllPresent = () => {
    const updated = { ...attendance }
    students.forEach(student => {
      updated[student.id] = { ...updated[student.id], status: 'present' }
    })
    setAttendance(updated)
  }

  const markAllAbsent = () => {
    const updated = { ...attendance }
    students.forEach(student => {
      updated[student.id] = { ...updated[student.id], status: 'absent' }
    })
    setAttendance(updated)
  }

  const presentCount = Object.values(attendance).filter(r => r.status === 'present').length
  const absentCount = Object.values(attendance).filter(r => r.status === 'absent').length
  const attendancePercentage = students.length > 0 ? Math.round((presentCount / students.length) * 100) : 0

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold font-heading">Attendance</h2>
        <p className="text-slate-600">Mark and track student attendance</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Select Batch</label>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select a batch</option>
                {batches.map((batch) => (
                  <option key={batch.id} value={batch.id}>{batch.name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end space-x-2">
              <Button variant="outline" onClick={markAllPresent} size="sm">
                <Check className="h-4 w-4 mr-1" />All Present
              </Button>
              <Button variant="outline" onClick={markAllAbsent} size="sm">
                <X className="h-4 w-4 mr-1" />All Absent
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {students.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{students.length}</p>
                  <p className="text-sm text-slate-600">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Check className="h-8 w-8 text-green-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{presentCount}</p>
                  <p className="text-sm text-slate-600">Present</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <X className="h-8 w-8 text-red-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{absentCount}</p>
                  <p className="text-sm text-slate-600">Absent</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-purple-500 mr-3" />
                <div>
                  <p className="text-2xl font-bold">{attendancePercentage}%</p>
                  <p className="text-sm text-slate-600">Attendance Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {selectedBatch && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Mark Attendance - {batches.find(b => b.id === selectedBatch)?.name}</CardTitle>
            <Button onClick={saveAttendance} disabled={saving || students.length === 0}>
              {saving ? (
                <><Save className="h-4 w-4 mr-2 animate-spin" />Saving...</>
              ) : (
                <><Save className="h-4 w-4 mr-2" />Save Attendance</>
              )}
            </Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-2 text-slate-600">Loading students...</p>
              </div>
            ) : students.length > 0 ? (
              <div className="space-y-4">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div>
                      <p className="font-medium">{student.full_name}</p>
                      <p className="text-sm text-slate-500">ID: {student.student_id}</p>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateAttendanceStatus(student.id, 'present')}
                          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            attendance[student.id]?.status === 'present'
                              ? 'bg-green-500 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-green-100'
                          }`}
                        >
                          <Check className="h-4 w-4 mr-1 inline" />Present
                        </button>
                        <button
                          onClick={() => updateAttendanceStatus(student.id, 'absent')}
                          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                            attendance[student.id]?.status === 'absent'
                              ? 'bg-red-500 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-red-100'
                          }`}
                        >
                          <X className="h-4 w-4 mr-1 inline" />Absent
                        </button>
                      </div>

                      <input
                        type="text"
                        placeholder="Notes"
                        value={attendance[student.id]?.notes || ''}
                        onChange={(e) => updateAttendanceNotes(student.id, e.target.value)}
                        className="px-3 py-2 border border-slate-300 rounded-md text-sm w-32 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600">No students found in this batch</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
