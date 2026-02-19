'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

type Mode = 'signin' | 'signup'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') ?? '/'

  const [mode, setMode] = useState<Mode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // If already logged in, redirect
  useEffect(() => {
    if (!mounted) return
    const token = localStorage.getItem('userToken')
    if (token) {
      router.replace(redirectTo)
    }
  }, [mounted, redirectTo, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (mode === 'signup' && !name.trim()) {
      setError('Please enter your name.')
      setLoading(false)
      return
    }
    if (!email.trim()) {
      setError('Please enter your email.')
      setLoading(false)
      return
    }
    if (!password || password.length < 4) {
      setError(mode === 'signup' ? 'Password must be at least 4 characters.' : 'Please enter your password.')
      setLoading(false)
      return
    }

    // Simulate API delay
    await new Promise((r) => setTimeout(r, 600))

    if (mode === 'signin') {
      // Simulated sign in: accept any email + password
      // Check if account exists (from signup) or allow any login
      const storedEmail = localStorage.getItem('userEmail')
      
      // If email matches a signed up account, or if no accounts exist, allow login
      if (!storedEmail || storedEmail === email) {
        localStorage.setItem('userToken', 'simulated-token-' + Date.now())
        localStorage.setItem('userEmail', email)
        const storedName = localStorage.getItem('userName')
        if (storedName) {
          localStorage.setItem('userName', storedName)
        }
        router.push(redirectTo)
        return
      } else {
        setError('Account not found. Please sign up first.')
        setLoading(false)
        return
      }
    }

    // Sign up: simulate account creation (DO NOT store token yet)
    // Store account info but don't log in
    localStorage.setItem('userEmail', email)
    localStorage.setItem('userPassword', password) // In real app, this would be hashed
    localStorage.setItem('userName', name.trim())
    
    // Clear form and switch to signin mode
    setSuccessMessage('Account created successfully! Please sign in.')
    setMode('signin')
    setName('')
    setPassword('')
    setLoading(false)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-netflix-black">
        <div className="text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-netflix-black">
      {/* Header with logo */}
      <header className="p-4 md:p-6">
        <Link href="/" className="inline-block text-2xl md:text-3xl font-bold text-netflix-red">
          NETFLIX
        </Link>
      </header>

      {/* Form card */}
      <main className="flex-1 flex items-center justify-center px-4 pb-16">
        <div className="w-full max-w-[400px]">
          <div className="bg-netflix-dark/90 rounded-lg p-6 md:p-10 shadow-xl">
            <h1 className="text-2xl md:text-3xl font-semibold mb-6">
              {mode === 'signin' ? 'Sign In' : 'Sign Up'}
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label htmlFor="name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded bg-gray-700 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                    autoComplete="name"
                  />
                </div>
              )}
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded bg-gray-700 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                  autoComplete="email"
                />
              </div>
              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded bg-gray-700 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                  autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                />
              </div>

              {error && (
                <p className="text-netflix-red text-sm" role="alert">
                  {error}
                </p>
              )}

              {successMessage && (
                <p className="text-green-500 text-sm" role="alert">
                  {successMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded py-3 font-semibold bg-netflix-red text-white hover:bg-red-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <p className="mt-6 text-gray-400 text-sm text-center">
              {mode === 'signin' ? (
                <>
                  New to Netflix?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signup')
                      setError('')
                      setSuccessMessage('')
                    }}
                    className="text-white hover:underline"
                  >
                    Sign up now
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('signin')
                      setError('')
                      setSuccessMessage('')
                    }}
                    className="text-white hover:underline"
                  >
                    Sign in
                  </button>
                </>
              )}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-netflix-black">
        <div className="text-gray-400">Loading...</div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  )
}
