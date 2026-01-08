'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Search, Edit, Trash2, GraduationCap, Users } from 'lucide-react'
import { AddBatchModal } from '@/components/dashboard/add-batch-modal'
import { toast } from 'sonner'

interface Batch {
  id: string
  name: string
  description: string
  start_date: string
  end_date: string
  is_active: boolean
  student_count?: number
}

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([])
  const [filteredBatches, setFilteredBatches] = useState<Batch[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)

  useEffect(() => {
    fetchBatches()
  }, [])

  useEffect(() => {
    const filtered = batches.filter(batch =>
      batch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      batch.description?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredBatches(filtered)
  }, [batches, searchTerm])

  const fetchBatches = async () => {
    try {
      const response = await fetch('/api/dashboard/batches')
      const data = await response.json()

      if (response.ok) {
        setBatches(data.batches || [])
      } else {
        console.error('Error:', data.error)
      }
    } catch (error) {
      console.error('Error fetching batches:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteBatch = async (batchId: string) => {
    if (!confirm('Are you sure you want to delete this batch?')) return

    try {
      const response = await fetch(`/api/dashboard/batches?id=${batchId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        setBatches(batches.filter(b => b.id !== batchId))
        toast.success('Batch deleted successfully')
      } else {
        toast.error('Failed to delete batch')
      }
    } catch (error) {
      console.error('Error deleting batch:', error)
      toast.error('Failed to delete batch')
    }
  }

  const toggleBatchStatus = async (batchId: string, currentStatus: boolean) => {
    try {
      const response = await fetch('/api/dashboard/batches/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: batchId, is_active: !currentStatus })
      })

      if (response.ok) {
        setBatches(batches.map(b => 
          b.id === batchId ? { ...b, is_active: !currentStatus } : b
        ))
        toast.success('Batch status updated')
      }
    } catch (error) {
      console.error('Error updating batch status:', error)
      toast.error('Failed to update batch status')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold font-heading">Batches</h2>
            <p className="text-slate-600">Manage your institute's classes and batches</p>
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
          <h2 className="text-3xl font-bold font-heading">Batches</h2>
          <p className="text-slate-600">Manage your institute's classes and batches</p>
        </div>
        <Button onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Batch
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search batches by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </CardContent>
      </Card>

      {/* Batches Grid */}
      {filteredBatches.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredBatches.map((batch) => (
            <Card key={batch.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <GraduationCap className="h-5 w-5 text-primary mr-2" />
                    <CardTitle className="text-lg">{batch.name}</CardTitle>
                  </div>
                  <button
                    onClick={() => toggleBatchStatus(batch.id, batch.is_active)}
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      batch.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {batch.is_active ? 'Active' : 'Inactive'}
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {batch.description && (
                    <p className="text-sm text-slate-600 line-clamp-2">{batch.description}</p>
                  )}

                  <div className="flex items-center text-sm text-slate-500">
                    <Users className="h-4 w-4 mr-1" />
                    {batch.student_count || 0} students
                  </div>

                  {batch.start_date && (
                    <div className="text-sm text-slate-500">
                      <strong>Start:</strong> {new Date(batch.start_date).toLocaleDateString()}
                    </div>
                  )}

                  {batch.end_date && (
                    <div className="text-sm text-slate-500">
                      <strong>End:</strong> {new Date(batch.end_date).toLocaleDateString()}
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteBatch(batch.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href={`/dashboard/students?batch=${batch.id}`}>View Students</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <GraduationCap className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No batches found</h3>
            <p className="text-slate-500 mb-4">
              {searchTerm ? 'No batches match your search criteria.' : 'Get started by creating your first batch or class.'}
            </p>
            {!searchTerm && (
              <Button onClick={() => setShowAddModal(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create First Batch
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      <AddBatchModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSuccess={() => {
          setShowAddModal(false)
          fetchBatches()
        }}
      />
    </div>
  )
}
