'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, BookOpen, Calendar, FileText, Download } from 'lucide-react'
import { AddAcademicModal } from '@/components/dashboard/add-academic-modal'

interface AcademicContent {
  id: string
  title: string
  description: string
  content_type: string
  file_url: string | null
  due_date: string | null
  created_at: string
  batches?: { name: string }
  school_admins?: { full_name: string }
}

export default function AcademicPage() {
  const [content, setContent] = useState<AcademicContent[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    fetchAcademicContent()
  }, [])

  const fetchAcademicContent = async () => {
    try {
      const response = await fetch('/api/dashboard/academic')
      const data = await response.json()

      if (response.ok) {
        setContent(data.content || [])
      }
    } catch (error) {
      console.error('Error fetching academic content:', error)
    } finally {
      setLoading(false)
    }
  }

  const getContentTypeIcon = (type: string) => {
    switch (type) {
      case 'assignment': return <FileText className="h-5 w-5 text-blue-500" />
      case 'material': return <BookOpen className="h-5 w-5 text-green-500" />
      case 'homework': return <Calendar className="h-5 w-5 text-purple-500" />
      default: return <FileText className="h-5 w-5 text-slate-500" />
    }
  }

  const getContentTypeColor = (type: string) => {
    switch (type) {
      case 'assignment': return 'bg-blue-100 text-blue-800'
      case 'material': return 'bg-green-100 text-green-800'
      case 'homework': return 'bg-purple-100 text-purple-800'
      default: return 'bg-slate-100 text-slate-800'
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold font-heading">Academic Content</h2>
            <p className="text-slate-600">Manage assignments and study materials</p>
          </div>
        </div>
        <div className="animate-pulse"><div className="h-64 bg-slate-200 rounded-lg"></div></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-heading">Academic Content</h2>
          <p className="text-slate-600">Manage assignments and study materials</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />Add Content
        </Button>
      </div>

      <AddAcademicModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => { setShowAddModal(false); fetchAcademicContent() }}
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <FileText className="h-8 w-8 text-blue-500 mr-3" />
              <div>
                <p className="text-2xl font-bold">{content.filter(c => c.content_type === 'assignment').length}</p>
                <p className="text-sm text-slate-600">Assignments</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <BookOpen className="h-8 w-8 text-green-500 mr-3" />
              <div>
                <p className="text-2xl font-bold">{content.filter(c => c.content_type === 'material').length}</p>
                <p className="text-sm text-slate-600">Study Materials</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center">
              <Calendar className="h-8 w-8 text-purple-500 mr-3" />
              <div>
                <p className="text-2xl font-bold">{content.filter(c => c.content_type === 'homework').length}</p>
                <p className="text-sm text-slate-600">Homework</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {content.length > 0 ? (
        <div className="space-y-4">
          {content.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    {getContentTypeIcon(item.content_type)}
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{item.title}</CardTitle>
                      <div className="flex items-center flex-wrap gap-2 text-sm text-slate-500">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getContentTypeColor(item.content_type)}`}>
                          {item.content_type.charAt(0).toUpperCase() + item.content_type.slice(1)}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {item.batches?.name || 'All Batches'}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(item.created_at).toLocaleDateString()}
                        </span>
                        {item.due_date && (
                          <span className="flex items-center text-red-600">Due: {new Date(item.due_date).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  {item.file_url && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={item.file_url} target="_blank" rel="noopener noreferrer">
                        <Download className="h-4 w-4 mr-1" />Download
                      </a>
                    </Button>
                  )}
                </div>
              </CardHeader>
              {item.description && (
                <CardContent>
                  <p className="text-slate-700 whitespace-pre-wrap">{item.description}</p>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <BookOpen className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No academic content yet</h3>
            <p className="text-slate-500 mb-4">Start sharing assignments and study materials with your students.</p>
            <Button onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />Add First Content
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
