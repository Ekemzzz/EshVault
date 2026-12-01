import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AuthCard, AuthField, AuthMessage } from '@/components/auth/AuthCard'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'
import { isSupabaseConfigured } from '@/lib/supabase'
import * as auth from '@/services/auth.service'

import { usePageMeta } from '@/lib/seo'

export function Login() {
  usePageMeta({ title: 'Sign in', noindex: true })
  const { status } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | undefined>(undefined)
  // Two ways in: the stored password, or a 6-digit code emailed on demand.
  const [mode, setMode] = useState<'password' | 'code'>('password')
  const [code, setCode] = useState('')
  const [codeSent, setCodeSent] = useState(false)

  // Already signed in? Skip the form. This also catches the visitor who
  // clicked the emailed link instead of typing the code, because the client
  // reads that session straight out of the URL.
  if (status === 'signed-in') {
    return <Navigate to={from} replace />
  }

  const switchMode = (next: 'password' | 'code') => {
    setMode(next)
    setCode('')
    setCodeSent(false)
    setError(undefined)
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isSupabaseConfigured) {
      setError('Sign-in is unavailable: no Supabase project is configured.')
      return
    }
    if (!email.trim() || !password) {
      setError('Enter your email and password.')
      return
    }
    setBusy(true)
    setError(undefined)
    auth
      .signIn(email.trim(), password)
      .then(() => navigate(from, { replace: true }))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.')
        setBusy(false)
      })
  }

  const sendCode = () => {
    if (!isSupabaseConfigured) {
      setError('Sign-in is unavailable: no Supabase project is configured.')
      return
    }
    if (!email.trim()) {
      setError('Enter your email address first.')
      return
    }
    setBusy(true)
    setError(undefined)
    auth
      .sendSignInCode(email.trim())
      .then(() => {
        setCodeSent(true)
        setBusy(false)
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Could not send a code. Please try again.')
        setBusy(false)
      })
  }

  const onSendCode = (e: React.FormEvent) => {
    e.preventDefault()
    sendCode()
  }

  const onVerifyCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isSupabaseConfigured) {
      setError('Sign-in is unavailable: no Supabase project is configured.')
      return
    }
    if (!/^\d{6}$/.test(code.trim())) {
      setError('Enter the 6-digit code from your email.')
      return
    }
    setBusy(true)
    setError(undefined)
    auth
      .verifySignInCode(email.trim(), code.trim())
      .then(() => navigate(from, { replace: true }))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'That code was not accepted. Request a new one.')
        setBusy(false)
      })
  }

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to save extensions, write reviews and vote on reviews."
      footer={
        <p className="text-muted-foreground">
          New here?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      {mode === 'password' ? (
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          {error && <AuthMessage kind="error">{error}</AuthMessage>}
          <AuthField
            label="Email"
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <AuthField
            label="Password"
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex items-center justify-between gap-3">
            <Link to="/forgot-password" className="text-sm text-muted-foreground hover:text-foreground hover:underline">
              Forgot password?
            </Link>
            <Button type="submit" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </Button>
          </div>
          <button
            type="button"
            onClick={() => switchMode('code')}
            className="focus-ring min-h-[44px] w-full rounded-md border border-input bg-transparent px-3 text-sm font-medium transition-colors hover:bg-muted/40"
          >
            Email me a sign-in link instead
          </button>
        </form>
      ) : (
        <form onSubmit={codeSent ? onVerifyCode : onSendCode} className="space-y-4" noValidate>
          {error && <AuthMessage kind="error">{error}</AuthMessage>}
          {codeSent && (
            <AuthMessage kind="success">
              We emailed {email.trim()}. Open the sign-in link in that message to continue, or enter
              the 6 digits below if the email shows them. Check spam if nothing landed.
            </AuthMessage>
          )}
          <AuthField
            label="Email"
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {codeSent && (
            <AuthField
              label="6-digit code"
              id="login-code"
              hint="Only needed when the email shows a code. If it shows a button, just open that instead."
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            />
          )}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => switchMode('password')}
              className="focus-ring rounded-md text-sm text-muted-foreground hover:text-foreground hover:underline"
            >
              Use my password instead
            </button>
            <Button type="submit" disabled={busy}>
              {busy ? 'Working…' : codeSent ? 'Verify and sign in' : 'Send sign-in email'}
            </Button>
          </div>
          {codeSent && (
            <button
              type="button"
              onClick={sendCode}
              disabled={busy}
              className="focus-ring rounded-md text-sm text-muted-foreground hover:text-foreground hover:underline disabled:opacity-50"
            >
              Send the email again
            </button>
          )}
        </form>
      )}
    </AuthCard>
  )
}
