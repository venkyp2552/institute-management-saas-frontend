'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createClient } from '@/lib/supabase/client'
import { Loader2, CheckCircle2, School, ArrowLeft, Mail } from 'lucide-react'
import { toast } from 'sonner'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const supabase = createClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/auth/reset-password`,
      })

      if (error) {
        setError(error.message)
        toast.error('Error', { description: error.message })
        return
      }

      toast.success('Email sent!', { description: 'Check your inbox for the reset link' })
      setSuccess(true)
    } catch (err) {
      setError('An unexpected error occurred')
      toast.error('Error', { description: 'An unexpected error occurred' })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob blob-1 absolute w-96 h-96 -top-48 -left-48" />
          <div className="blob blob-2 absolute w-80 h-80 bottom-0 right-0" />
        </div>
        <div className="absolute inset-0 bg-grid opacity-30" />

        <div className="max-w-md w-full relative z-10">
          <Card className="glass-card shadow-xl animate-scale-in">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-secondary to-emerald-600 mb-6 shadow-lg animate-bounce-soft">
                <CheckCircle2 className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-heading">Check Your Email</CardTitle>
              <CardDescription className="mt-2">
                We have sent a password reset link to your email address
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="glass p-4 rounded-xl">
                <Mail className="h-8 w-8 mx-auto mb-3 text-primary icon-bounce" />
                <p className="text-sm text-muted-foreground">
                  A password reset link has been sent to <br />
                  <strong className="font-semibold text-foreground">{email}</strong>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Click the link in the email to reset your password
                </p>
              </div>
              
              <Button variant="outline" size="lg" className="w-full glass-button group" asChild>
                <Link href="/auth/login">
                  <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Login
                </Link>
              </Button>
              
              <p className="text-xs text-muted-foreground">
                Did not receive the email? Check your spam folder
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob blob-1 absolute w-96 h-96 -top-48 -left-48" />
        <div className="blob blob-2 absolute w-80 h-80 bottom-0 right-0" />
        <div className="blob blob-3 absolute w-72 h-72 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="max-w-md w-full space-y-8 relative z-10">
        <div className="text-center animate-slide-down">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg hover-lift">
              <School className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="font-heading text-4xl font-bold mb-2">
            Forgot Password?
          </h1>
          <p className="text-muted-foreground text-lg">
            No worries, we will send you reset instructions
          </p>
        </div>

        <Card className="glass-card shadow-xl animate-slide-up">
          <CardHeader className="space-y-1 pb-6">
            <CardTitle className="text-2xl font-heading text-center">Reset Password</CardTitle>
            <CardDescription className="text-center">
              Enter your email address and we will send you a link to reset your password
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="glass bg-destructive/10 border-l-4 border-destructive text-destructive px-4 py-3 rounded-lg text-sm animate-scale-in">
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="glass-input text-base"
                />
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full text-base font-semibold group"
                size="lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                    Send Reset Link
                  </>
                )}
              </Button>

              <div className="text-center">
                <Link 
                  href="/auth/login" 
                  className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors group"
                >
                  <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  Back to Login
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
