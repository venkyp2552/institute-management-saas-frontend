import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { instituteName, adminName, email, password, phone, address, selectedPlan } = body

    // Use admin client to create user and bypass email confirmation
    const adminSupabase = createAdminClient()
    
    // Create user with admin client (auto-confirms email)
    const { data: authData, error: authError } = await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        full_name: adminName,
        institute_name: instituteName,
      }
    })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json({ error: 'Failed to create user' }, { status: 400 })
    }

    // Create school
    const { data: schoolData, error: schoolError } = await adminSupabase
      .from('schools')
      .insert({
        name: instituteName,
        email: email,
        phone: phone || null,
        address: address || null,
        subscription_plan: selectedPlan || 'basic',
        subscription_status: selectedPlan === 'basic' ? 'active' : 'inactive'
      })
      .select()
      .single()

    if (schoolError) {
      console.error('School creation error:', schoolError)
      await adminSupabase.auth.admin.deleteUser(authData.user.id)
      return NextResponse.json({ error: 'Failed to create institute profile: ' + schoolError.message }, { status: 400 })
    }

    // Create school admin
    const { error: adminError } = await adminSupabase
      .from('school_admins')
      .insert({
        school_id: schoolData.id,
        user_id: authData.user.id,
        email: email,
        full_name: adminName,
        is_primary: true
      })

    if (adminError) {
      console.error('Admin creation error:', adminError)
      await adminSupabase.from('schools').delete().eq('id', schoolData.id)
      await adminSupabase.auth.admin.deleteUser(authData.user.id)
      return NextResponse.json({ error: 'Failed to create admin profile: ' + adminError.message }, { status: 400 })
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Account created successfully. You can now sign in.',
      user: { id: authData.user.id, email: authData.user.email }
    })

  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 })
  }
}
