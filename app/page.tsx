'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

import {
  Sparkles,
  Hash,
  UserCircle2,
  Rocket,
  ArrowRight,
  Copy,
  Menu,
  X,
} from 'lucide-react'

import { supabase } from '@/lib/supabase'

export default function Home() {
  const router = useRouter()

  const [user, setUser] = useState<any>(null)
  const [loadingUser, setLoadingUser] = useState(true)

  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [mode, setMode] = useState('caption')

  const [mobileMenu, setMobileMenu] =
    useState(false)

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    setUser(user)
    setLoadingUser(false)
  }

  async function generateContent() {
    if (!prompt) return

    if (!user) {
      router.push('/login')
      return
    }

    setLoading(true)
    setResult('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type':
            'application/json',
        },
        body: JSON.stringify({
          prompt,
          mode,
        }),
      })

      const data = await response.json()

      setResult(data.text)

      await supabase.from('generations').insert({
        user_id: user.id,
        prompt,
        result: data.text,
        mode,
      })
    } catch (error) {
      setResult(
        'Failed to generate content'
      )
    }

    setLoading(false)
  }

  async function copyText(text: string) {
    await navigator.clipboard.writeText(text)
  }

  async function logout() {
    await supabase.auth.signOut()

    router.refresh()

    location.reload()
  }

  const features = [
    {
      title: 'AI Captions',
      desc: 'Generate viral captions instantly.',
      icon: Sparkles,
    },

    {
      title: 'Trending Hashtags',
      desc: 'Hashtags optimized for reach.',
      icon: Hash,
    },

    {
      title: 'Bio Generator',
      desc: 'Create premium creator bios.',
      icon: UserCircle2,
    },

    {
      title: 'Viral Hooks',
      desc: 'Write scroll-stopping hooks.',
      icon: Rocket,
    },
  ]

  const tabs = [
    'caption',
    'hashtags',
    'bio',
    'hooks',
  ]

  if (loadingUser) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        Loading...
      </main>
    )
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_40%)]" />

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed left-0 top-0 z-50 w-full"
      >
        <div className="mx-auto mt-6 max-w-7xl px-4">
          <div className="flex items-center justify-between rounded-2xl border border-white/[0.05] bg-white/[0.03] px-6 py-4 backdrop-blur-xl">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-violet-400" />

              <h1 className="text-lg font-semibold tracking-tight">
                Genora AI
              </h1>
            </div>

            {/* Desktop Nav */}
            <div className="hidden items-center gap-8 md:flex">
              <a
                href="/about"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                About
              </a>

              <a
                href="/pricing"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Pricing
              </a>

              <a
                href="/dashboard"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Dashboard
              </a>

              <a
                href="/contact"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Contact
              </a>
            </div>

            {/* Desktop Right */}
            <div className="hidden items-center gap-4 md:flex">
              {user ? (
                <button
                  onClick={logout}
                  className="rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400 transition hover:bg-red-500/20"
                >
                  Logout
                </button>
              ) : (
                <a
                  href="/login"
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm transition hover:bg-white/[0.06]"
                >
                  Login
                </a>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() =>
                setMobileMenu(!mobileMenu)
              }
              className="flex items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] p-2 md:hidden"
            >
              {mobileMenu ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenu && (
            <div className="mt-3 rounded-2xl border border-white/[0.05] bg-[#0b0b0b]/95 p-6 backdrop-blur-2xl md:hidden">
              <div className="flex flex-col gap-5 text-gray-300">
                <a href="/about">About</a>

                <a href="/pricing">
                  Pricing
                </a>

                <a href="/dashboard">
                  Dashboard
                </a>

                <a href="/contact">
                  Contact
                </a>

                <a href="/privacy">
                  Privacy
                </a>

                <a href="/terms">
                  Terms
                </a>

                {user ? (
                  <button
                    onClick={logout}
                    className="rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-red-400"
                  >
                    Logout
                  </button>
                ) : (
                  <a
                    href="/login"
                    className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-5 py-3 text-center"
                  >
                    Login
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-44 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-full border border-white/[0.05] bg-white/[0.03] px-5 py-2 text-sm text-gray-400 backdrop-blur-xl"
        >
          ✨ AI Powered Creator Platform
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-10 max-w-6xl text-[64px] font-black leading-[0.9] tracking-[-0.06em] text-white md:text-[120px]"
        >
          Create Viral
          <br />
          Content With AI
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 max-w-3xl text-lg leading-9 text-gray-500"
        >
          Create high-performing captions,
          viral hooks, creator bios, and
          trend-ready content in seconds
          using AI built for modern
          creators.
        </motion.p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => {
              document
                .getElementById('generator')
                ?.scrollIntoView({
                  behavior: 'smooth',
                })
            }}
            className="group flex items-center gap-2 rounded-2xl bg-white px-8 py-4 font-medium text-black transition hover:bg-gray-200"
          >
            Start Creating

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </button>

          <button
            onClick={() => {
              setPrompt(
                'Luxury travel captions'
              )
            }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] px-8 py-4 font-medium text-white transition hover:bg-white/[0.08]"
          >
            See Example
          </button>
        </div>

        {/* Features */}
        <div className="mt-28 grid w-full max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map(
            (feature, index) => {
              const Icon = feature.icon

              return (
                <motion.div
                  key={feature.title}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  className="group rounded-[28px] border border-white/[0.05] bg-white/[0.025] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04]">
                    <Icon
                      size={20}
                      className="text-violet-300"
                    />
                  </div>

                  <h3 className="mt-6 text-xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-500">
                    {feature.desc}
                  </p>
                </motion.div>
              )
            }
          )}
        </div>

        {/* Generator */}
        <motion.div
          id="generator"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-28 w-full max-w-5xl rounded-[36px] border border-white/[0.05] bg-white/[0.025] p-6 backdrop-blur-2xl"
        >
          {/* Tabs */}
          <div className="mb-6 flex flex-wrap justify-center gap-3">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() =>
                  setMode(tab)
                }
                className={`rounded-full px-5 py-2 text-sm font-medium capitalize transition ${
                  mode === tab
                    ? 'bg-white text-black'
                    : 'border border-white/[0.06] bg-white/[0.03] text-gray-500 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Suggested Prompts */}
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {(mode === 'caption'
              ? [
                  'Luxury travel captions',
                  'Aesthetic morning captions',
                  'Sunset beach vibes',
                  'Coffee shop aesthetic',
                ]
              : mode === 'hashtags'
              ? [
                  'Fitness hashtags',
                  'Travel hashtags',
                  'Startup hashtags',
                  'Fashion hashtags',
                ]
              : mode === 'bio'
              ? [
                  'Startup founder bio',
                  'AI creator bio',
                  'Minimal aesthetic bio',
                  'Tech influencer bio',
                ]
              : [
                  'Fitness reel hooks',
                  'Viral startup hooks',
                  'YouTube intro hooks',
                  'Motivation reel hooks',
                ]
            ).map((item) => (
              <button
                key={item}
                onClick={() =>
                  setPrompt(item)
                }
                className="rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-3 text-sm text-gray-400 transition-all duration-300 hover:bg-white/[0.06] hover:text-white"
              >
                ✨ {item}
              </button>
            ))}
          </div>

          {/* Textarea */}
          <textarea
            placeholder={`Enter topic for ${mode} generation...`}
            value={prompt}
            onChange={(e) =>
              setPrompt(e.target.value)
            }
            className="h-48 w-full resize-none rounded-[28px] border border-white/[0.05] bg-black/20 p-6 text-lg text-white outline-none placeholder:text-gray-600"
          />

          {/* Generate */}
          <button
            onClick={generateContent}
            disabled={loading}
            className="mt-5 w-full rounded-[24px] bg-gradient-to-r from-violet-600 to-indigo-500 py-5 text-lg font-semibold text-white transition hover:opacity-90"
          >
            {loading
              ? 'Generating Content...'
              : `Generate ${mode}`}
          </button>

          {/* Result */}
          <div className="mt-6 rounded-[28px] border border-white/[0.05] bg-black/20 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-semibold">
                AI Result
              </h3>

              {result && (
                <button
                  onClick={() =>
                    copyText(result)
                  }
                  className="rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-2 transition hover:bg-white/[0.06]"
                >
                  <Copy size={16} />
                </button>
              )}
            </div>

            <div className="min-h-[180px] whitespace-pre-wrap rounded-2xl border border-white/[0.04] bg-white/[0.02] p-6 leading-8 text-gray-300">
              {result || (
                <div className="flex h-[140px] items-center justify-center text-gray-600">
                  ✨ Your AI generated content
                  will appear here
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="relative z-10 mt-32 w-full border-t border-white/[0.05] px-6 py-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="text-lg font-semibold">
                Genora AI
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                AI powered content generation
                platform.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              <a
                href="/about"
                className="transition hover:text-white"
              >
                About
              </a>

              <a
                href="/pricing"
                className="transition hover:text-white"
              >
                Pricing
              </a>

              <a
                href="/privacy"
                className="transition hover:text-white"
              >
                Privacy
              </a>

              <a
                href="/terms"
                className="transition hover:text-white"
              >
                Terms
              </a>

              <a
                href="/dashboard"
                className="transition hover:text-white"
              >
                Dashboard
              </a>

              <a
                href="/contact"
                className="transition hover:text-white"
              >
                Contact
              </a>
            </div>
          </div>
        </footer>
      </section>
    </main>
  )
}