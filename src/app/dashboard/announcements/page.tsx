'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Megaphone, Edit, Trash2, Calendar } from 'lucide-react'
import { AddAnnouncementModal } from '@/components/dashboard/add-announcement-modal'
import { toast } from 'sonner'

interface Announcement {
  id: string
  title: string
  content: string
  batch_id: string | null
  batches?: { name: string } | null
  is_active: boolean
  created_at: string
  created_by: string
  school_admins?: { full_name: string }
}

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('/api/dashboard/announcements')
      const data = await response.json()

      if (response.ok) {
        setAnnouncements(data.announcements || [])
      }
    } catch (error) {
      console.error('Error fetching announcements:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAnnouncement = async (announcementId: string) => {
    if (!confirm('Are you sure you want to delete this announcement?')) return

    try {
      const response = await fetch(`/api/dashboard/announcements?id=${announcementId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setAnnouncements(announcements.filter(a => a.id !== announcementId))
        toast.success('Announcement deleted successfully')
      } else {
        toast.error('Failed to delete announcement')
      }
    } catch (error) {
      console.error('Error deleting announcement:', error)
      toast.error('Failed to delete announcement')
    }
  }

  const toggleAnnouncementStatus = async (announcementId: string, currentStatus: boolean) => {
    try {
      const response = await fetch('/api/dashboard/announcements', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: announcementId, is_active: !currentStatus })
      })

      if (response.ok) {
        setAnnouncements(announcements.map(a => 
          a.id === announcementId ? { ...a, is_active: !currentStatus } : a
        ))
        toast.success('Announcement status updated')
      }
    } catch (error) {
      console.error('Error updating announcement status:', error)
      toast.error('Failed to update announcement status')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold font-heading">Announcements</h2>
            <p className="text-slate-600">Share updates and news with your students</p>
          </div>
        </div>
        <div className="animate-pulse">
          <div className="h-64 bg-slate-200 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-heading">Announcements</h2>
          <p className="text-slate-600">Share updates and news with your students</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Announcement
        </Button>
      </div>

      {announcements.length > 0 ? (
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card key={announcement.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <Megaphone className="h-5 w-5 text-primary mt-1" />
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{announcement.title}</CardTitle>
                      <div className="flex items-center flex-wrap gap-2 text-sm text-slate-500">
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(announcement.created_at).toLocaleDateString()}
                        </span>
                        <span>By: {announcement.school_admins?.full_name || 'Admin'}</span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {announcement.batches?.name || 'All Batches'}
                        </span>
                        <button
                          onClick={() => toggleAnnouncementStatus(announcement.id, announcement.is_active)}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            announcement.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {announcement.is_active ? 'Active' : 'Inactive'}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDeleteAnnouncement(announcement.id)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 whitespace-pre-wrap">{announcement.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <Megaphone className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No announcements yet</h3>
            <p className="text-slate-500 mb-4">Start communicating with your students by creating your first announcement.</p>
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create First Announcement
            </Button>
          </CardContent>
        </Card>
      )}

      <AddAnnouncementModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => {
          setShowAddModal(false)
          fetchAnnouncements()
        }}
      />
    </div>
  )
}
