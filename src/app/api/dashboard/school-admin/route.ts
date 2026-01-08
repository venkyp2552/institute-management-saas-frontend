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

    // Use admin client to bypass RLS
    const adminSupabase = createAdminClient()

    const { data: schoolAdmin, error } = await adminSupabase
      .from('school_admins')
      .select(`
        *,
        schools (*)
      `)
      .eq('user_id', user.id)
      .single()

    if (error || !schoolAdmin) {
      return NextResponse.json({ error: 'School admin not found' }, { status: 404 })
    }

    return NextResponse.json({ schoolAdmin })
  } catch (error) {
    console.error('Error fetching school admin:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
