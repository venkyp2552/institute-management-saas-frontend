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

    // Get school admin
    const { data: schoolAdmin } = await adminSupabase
      .from('school_admins')
      .select('school_id')
      .eq('user_id', user.id)
      .single()

    if (!schoolAdmin) {
      return NextResponse.json({ error: 'School admin not found' }, { status: 404 })
    }

    // Fetch batches
    const { data: batches, error } = await adminSupabase
      .from('batches')
      .select('*')
      .eq('school_id', schoolAdmin.school_id)
      .order('created_at', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    // Get student counts for each batch
    const batchesWithCounts = await Promise.all(
      (batches || []).map(async (batch) => {
        const { count } = await adminSupabase
          .from('students')
          .select('*', { count: 'exact', head: true })
          .eq('batch_id', batch.id)
          .eq('is_active', true)

        return {
          ...batch,
          student_count: count || 0
        }
      })
    )

    return NextResponse.json({ batches: batchesWithCounts })
  } catch (error) {
    console.error('Error fetching batches:', error)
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

    // Get school admin
    const { data: schoolAdmin } = await adminSupabase
      .from('school_admins')
      .select('school_id')
      .eq('user_id', user.id)
      .single()

    if (!schoolAdmin) {
      return NextResponse.json({ error: 'School admin not found' }, { status: 404 })
    }

    const { data: batch, error } = await adminSupabase
      .from('batches')
      .insert({
        name: body.name,
        description: body.description || null,
        start_date: body.start_date || null,
        end_date: body.end_date || null,
        school_id: schoolAdmin.school_id
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ batch })
  } catch (error) {
    console.error('Error creating batch:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const batchId = searchParams.get('id')

    if (!batchId) {
      return NextResponse.json({ error: 'Batch ID required' }, { status: 400 })
    }

    const adminSupabase = createAdminClient()

    // Remove students from batch first
    await adminSupabase
      .from('students')
      .update({ batch_id: null })
      .eq('batch_id', batchId)

    // Delete batch
    const { error } = await adminSupabase
      .from('batches')
      .delete()
      .eq('id', batchId)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting batch:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
