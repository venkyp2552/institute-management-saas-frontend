import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const adminSupabase = createAdminClient()

    const { data: schoolAdmin } = await adminSupabase
      .from('school_admins')
      .select('school_id')
      .eq('user_id', user.id)
      .single()

    if (!schoolAdmin) {
      return NextResponse.json({ error: 'School admin not found' }, { status: 404 })
    }

    const { searchParams } = new URL(request.url)
    const batchId = searchParams.get('batch')
    const date = searchParams.get('date')

    if (!batchId || !date) {
      return NextResponse.json({ error: 'Batch ID and date required' }, { status: 400 })
    }

    const { data: attendance, error } = await adminSupabase
      .from('attendance')
      .select('*')
      .eq('batch_id', batchId)
      .eq('date', date)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ attendance: attendance || [] })
  } catch (error) {
    console.error('Error fetching attendance:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const body = await request.json()
    const adminSupabase = createAdminClient()

    const { data: schoolAdmin } = await adminSupabase
      .from('school_admins')
      .select('school_id, id')
      .eq('user_id', user.id)
      .single()

    if (!schoolAdmin) {
      return NextResponse.json({ error: 'School admin not found' }, { status: 404 })
    }

    // Delete existing attendance for this date and batch
    await adminSupabase
      .from('attendance')
      .delete()
      .eq('batch_id', body.batch_id)
      .eq('date', body.date)

    // Prepare attendance records
    const attendanceRecords = body.records.map((record: any) => ({
      school_id: schoolAdmin.school_id,
      student_id: record.student_id,
      batch_id: body.batch_id,
      date: body.date,
      status: record.status,
      notes: record.notes || null,
      marked_by: schoolAdmin.id
    }))

    // Insert new attendance records
    const { error } = await adminSupabase
      .from('attendance')
      .insert(attendanceRecords)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving attendance:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
