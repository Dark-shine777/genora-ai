'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function handleLogin() {
    if (!email) return

    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (error) {
      setMessage(error.message)
    } else {
      setMessage('Magic link sent. Check your email.')
    }

    setLoading(false)
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
      <div className="w-full max-w-md rounded-[32px] border border-white/[0.05] bg-white/[0.03] p-8 backdrop-blur-xl">
        <h1 className="text-4xl font-black">
          Welcome Back
        </h1>

        <p className="mt-4 leading-8 text-gray-500">
          Sign in to continue using Genora AI.
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-8 w-full rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4 outline-none"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 py-4 font-semibold transition hover:opacity-90"
        >
          {loading ? 'Sending...' : 'Continue'}
        </button>

        {message && (
          <p className="mt-5 text-center text-sm text-gray-400">
            {message}
          </p>
        )}
      </div>
    </main>
  )
}