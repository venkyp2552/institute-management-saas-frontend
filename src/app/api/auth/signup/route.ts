import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { instituteName, adminName, email, password, phone, address, selectedPlan } = body

    // Initialize Supabase Client
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      console.error('Missing Supabase environment variables')
      return NextResponse.json({
        error: 'Server configuration error: Missing Supabase credentials'
      }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // 1. Sign Up User (Public)
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: adminName,
          institute_name: instituteName,
        }
      }
    })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json({ error: 'Failed to create user' }, { status: 400 })
    }

    // 2. Create School (Assuming RLS policies allow insertion by anon or authenticated user)
    // Even if email is not confirmed, we proceed to create the data structure.

    const { data: schoolData, error: schoolError } = await supabase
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
      // Note: We cannot easily delete the user if we don't have service role key, 
      // but the user exists. We return error.
      return NextResponse.json({ error: 'Failed to create institute profile: ' + schoolError.message }, { status: 400 })
    }

    // 3. Create School Admin
    const { error: adminError } = await supabase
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
      // Cleanup attempt (might fail if RLS prevents delete)
      await supabase.from('schools').delete().eq('id', schoolData.id)
      return NextResponse.json({ error: 'Failed to create admin profile: ' + adminError.message }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: 'Account created successfully. Please check your email to confirm your account.',
      user: { id: authData.user.id, email: authData.user.email }
    })

  } catch (error: any) {
    console.error('Signup error details:', {
      message: error.message,
      stack: error.stack,
      envSet: {
        url: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
        key: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
      }
    })
    return NextResponse.json({
      error: 'An unexpected error occurred',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 })
  }
}
