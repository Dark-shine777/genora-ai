'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import {
  Copy,
  Trash2,
  Sparkles,
  Hash,
  UserCircle2,
  Rocket,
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
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-5xl font-black tracking-tight">
              Dashboard
            </h1>

            <p className="mt-3 text-gray-500">
              View your AI generation history.
            </p>
          </div>

          <a
            href="/"
            className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 py-3 transition hover:bg-white/[0.06]"
          >
            Back Home
          </a>
        </div>

        {/* Stats */}
        <div className="mb-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-[28px] border border-white/[0.05] bg-white/[0.03] p-7">
            <p className="text-gray-500">
              Total Generations
            </p>

            <h2 className="mt-3 text-4xl font-black">
              {items.length}
            </h2>
          </div>

          <div className="rounded-[28px] border border-white/[0.05] bg-white/[0.03] p-7">
            <p className="text-gray-500">
              Active Mode
            </p>

            <h2 className="mt-3 text-4xl font-black">
              AI
            </h2>
          </div>

          <div className="rounded-[28px] border border-white/[0.05] bg-white/[0.03] p-7">
            <p className="text-gray-500">
              Status
            </p>

            <h2 className="mt-3 text-4xl font-black text-green-400">
              Online
            </h2>
          </div>
        </div>

        {/* History */}
        <div className="rounded-[32px] border border-white/[0.05] bg-white/[0.03] p-6">
          <h2 className="mb-6 text-2xl font-bold">
            Recent Generations
          </h2>

          {loading ? (
            <div className="py-20 text-center text-gray-500">
              Loading...
            </div>
          ) : items.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              No generations yet.
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[28px] border border-white/[0.05] bg-black/20 p-6"
                >
                  {/* Top */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.04] text-violet-300">
                        {getIcon(item.mode)}
                      </div>

                      <div>
                        <h3 className="font-semibold capitalize">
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
                        className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3 transition hover:bg-white/[0.06]"
                      >
                        <Copy size={18} />
                      </button>

                      <button
                        onClick={() =>
                          deleteItem(item.id)
                        }
                        className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-red-400 transition hover:bg-red-500/20"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  {/* Prompt */}
                  <div className="mb-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] p-5">
                    <p className="text-sm text-gray-500">
                      Prompt
                    </p>

                    <p className="mt-2 text-gray-300">
                      {item.prompt}
                    </p>
                  </div>

                  {/* Result */}
                  <div className="rounded-2xl border border-white/[0.04] bg-white/[0.02] p-5">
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