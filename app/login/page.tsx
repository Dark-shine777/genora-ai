'use client'

import { useEffect, useState } from 'react'

import { useRouter } from 'next/navigation'

import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const router = useRouter()

  const [loading, setLoading] =
    useState(true)

  const [authLoading, setAuthLoading] =
    useState(false)

  const [isSignup, setIsSignup] =
    useState(false)

  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      router.push('/dashboard')
    }

    setLoading(false)
  }

  async function handleAuth(
    e: any
  ) {
    e.preventDefault()

    setAuthLoading(true)

    try {
      if (isSignup) {
        const { error } =
          await supabase.auth.signUp({
            email,
            password,
          })

        if (error)
          return alert(error.message)

        alert(
          'Signup successful'
        )
      } else {
        const { error } =
          await supabase.auth.signInWithPassword(
            {
              email,
              password,
            }
          )

        if (error)
          return alert(error.message)

        router.push('/dashboard')
      }
    } catch (error) {
      alert('Something went wrong')
    }

    setAuthLoading(false)
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-white/10 border-t-violet-500" />

          <h2 className="mt-8 text-3xl font-bold">
            Checking Session
          </h2>

          <p className="mt-4 text-gray-500">
            Preparing your AI workspace...
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#050505] px-6 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.15),transparent_40%)]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Card */}
      <div className="relative z-10 w-full max-w-md rounded-[36px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-2xl">
        {/* Badge */}
        <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
          ✨ Genora AI Access
        </div>

        {/* Title */}
        <h1 className="mt-8 text-5xl font-black tracking-[-0.06em]">
          {isSignup
            ? 'Create Account'
            : 'Welcome Back'}
        </h1>

        <p className="mt-5 leading-8 text-gray-500">
          Access your premium AI content workspace.
        </p>

        {/* Form */}
        <form
          onSubmit={handleAuth}
          className="mt-10 space-y-6"
        >
          {/* Email */}
          <div>
            <label className="mb-3 block text-sm text-gray-400">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              placeholder="Enter your email"
              className="w-full rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4 outline-none transition focus:border-violet-500/30"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-3 block text-sm text-gray-400">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              placeholder="Enter your password"
              className="w-full rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4 outline-none transition focus:border-violet-500/30"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={authLoading}
            className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 py-4 font-semibold transition hover:opacity-90"
          >
            {authLoading
              ? isSignup
                ? 'Creating Account...'
                : 'Logging In...'
              : isSignup
              ? 'Create Account'
              : 'Login'}
          </button>
        </form>

        {/* Toggle */}
        <div className="mt-8 text-center text-gray-500">
          {isSignup
            ? 'Already have an account?'
            : "Don't have an account?"}

          <button
            onClick={() =>
              setIsSignup(
                !isSignup
              )
            }
            className="ml-2 text-violet-400 transition hover:text-violet-300"
          >
            {isSignup
              ? 'Login'
              : 'Sign Up'}
          </button>
        </div>
      </div>
    </main>
  )
}