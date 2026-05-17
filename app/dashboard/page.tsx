'use client'

import { useEffect, useState } from 'react'

import Navbar from '@/components/Navbar'

import { supabase } from '@/lib/supabase'

import {
  Copy,
  Trash2,
  Sparkles,
  Hash,
  UserCircle2,
  Rocket,
  Activity,
  Clock3,
  Wand2,
} from 'lucide-react'

export default function DashboardPage() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  async function fetchHistory() {
    setLoading(true)

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setLoading(false)
      return
    }

    const { data } = await supabase
      .from('generations')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', {
        ascending: false,
      })

    setItems(data || [])

    setLoading(false)
  }

  async function deleteItem(id: string) {
    await supabase
      .from('generations')
      .delete()
      .eq('id', id)

    fetchHistory()
  }

  async function copyText(text: string) {
    await navigator.clipboard.writeText(text)
  }

  function getIcon(mode: string) {
    switch (mode) {
      case 'caption':
        return <Sparkles size={18} />

      case 'hashtags':
        return <Hash size={18} />

      case 'bio':
        return <UserCircle2 size={18} />

      default:
        return <Rocket size={18} />
    }
  }

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-12 text-white">
      <Navbar />

      {/* Background Glow */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.12),transparent_40%)]" />

      <div className="relative z-10 mx-auto mt-28 max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
              ✨ Genora AI Dashboard
            </div>

            <h1 className="mt-6 text-6xl font-black tracking-[-0.06em]">
              Your AI Workspace
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-500">
              Manage, review, copy, and organize all your AI generated content in one place.
            </p>
          </div>

          <a
            href="/"
            className="inline-flex items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03] px-6 py-4 font-medium transition hover:bg-white/[0.06]"
          >
            Back Home
          </a>
        </div>

        {/* Stats */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {/* Card */}
          <div className="rounded-[32px] border border-white/[0.05] bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
              <Activity size={24} />
            </div>

            <p className="mt-6 text-gray-500">
              Total Generations
            </p>

            <h2 className="mt-3 text-5xl font-black">
              {items.length}
            </h2>
          </div>

          {/* Card */}
          <div className="rounded-[32px] border border-white/[0.05] bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
              <Wand2 size={24} />
            </div>

            <p className="mt-6 text-gray-500">
              AI Engine
            </p>

            <h2 className="mt-3 text-5xl font-black">
              Active
            </h2>
          </div>

          {/* Card */}
          <div className="rounded-[32px] border border-white/[0.05] bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500/10 text-green-300">
              <Clock3 size={24} />
            </div>

            <p className="mt-6 text-gray-500">
              Status
            </p>

            <h2 className="mt-3 text-5xl font-black text-green-400">
              Online
            </h2>
          </div>
        </div>

        {/* History */}
        <div className="rounded-[36px] border border-white/[0.05] bg-white/[0.03] p-6 backdrop-blur-2xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">
                Recent Generations
              </h2>

              <p className="mt-2 text-gray-500">
                Your latest AI generated content history.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="h-14 w-14 animate-spin rounded-full border-4 border-white/10 border-t-violet-500" />

              <p className="mt-6 text-gray-500">
                Loading your dashboard...
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/[0.03] text-violet-300">
                <Sparkles size={34} />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                No Generations Yet
              </h3>

              <p className="mt-4 max-w-md leading-8 text-gray-500">
                Start generating captions, hooks, hashtags, and bios using Genora AI.
              </p>

              <a
                href="/"
                className="mt-8 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-8 py-4 font-semibold transition hover:opacity-90"
              >
                Start Creating
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[32px] border border-white/[0.05] bg-black/20 p-6 transition hover:border-violet-500/20"
                >
                  {/* Top */}
                  <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.04] text-violet-300">
                        {getIcon(item.mode)}
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold capitalize">
                          {item.mode}
                        </h3>

                        <p className="text-sm text-gray-500">
                          {new Date(
                            item.created_at
                          ).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() =>
                          copyText(item.result)
                        }
                        className="rounded-2xl border border-white/[0.06] bg-white/[0.03] p-3 transition hover:bg-white/[0.06]"
                      >
                        <Copy size={18} />
                      </button>

                      <button
                        onClick={() =>
                          deleteItem(item.id)
                        }
                        className="rounded-2xl border border-red-500/20 bg-red-500/10 p-3 text-red-400 transition hover:bg-red-500/20"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Prompt */}
                  <div className="mb-5 rounded-3xl border border-white/[0.04] bg-white/[0.02] p-5">
                    <p className="text-sm text-gray-500">
                      Prompt
                    </p>

                    <p className="mt-3 leading-8 text-gray-300">
                      {item.prompt}
                    </p>
                  </div>

                  {/* Result */}
                  <div className="rounded-3xl border border-white/[0.04] bg-white/[0.02] p-5">
                    <p className="text-sm text-gray-500">
                      AI Result
                    </p>

                    <p className="mt-3 whitespace-pre-wrap leading-8 text-gray-300">
                      {item.result}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}