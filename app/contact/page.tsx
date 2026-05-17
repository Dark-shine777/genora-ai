'use client'

import { useState } from 'react'

import Navbar from '@/components/Navbar'

export default function ContactPage() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: any) {
    e.preventDefault()

    setSent(true)
  }

  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <Navbar />

      <div className="mx-auto mt-24 max-w-4xl">
        <div className="rounded-[40px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-xl">
          <div className="text-center">
            <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
              ✨ Contact Genora AI
            </div>

            <h1 className="mt-8 text-6xl font-black tracking-[-0.06em]">
              Get In Touch
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500">
              Have questions, feedback, or partnership inquiries? Reach out to us.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-14 space-y-6"
          >
            <div>
              <label className="mb-3 block text-sm text-gray-400">
                Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm text-gray-400">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-3 block text-sm text-gray-400">
                Message
              </label>

              <textarea
                placeholder="Write your message..."
                className="h-40 w-full resize-none rounded-2xl border border-white/[0.06] bg-black/20 px-5 py-4 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 py-4 font-semibold transition hover:opacity-90"
            >
              Send Message
            </button>
          </form>

          {sent && (
            <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/10 p-4 text-center text-green-400">
              Message sent successfully.
            </div>
          )}
        </div>
      </div>
    </main>
  )
}