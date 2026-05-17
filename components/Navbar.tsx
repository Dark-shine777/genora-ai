'use client'

import Link from 'next/link'
import { useState } from 'react'

import {
  Menu,
  X,
} from 'lucide-react'

export default function Navbar() {
  const [mobileMenu, setMobileMenu] =
    useState(false)

  return (
    <nav className="fixed left-0 top-0 z-50 w-full">
      <div className="mx-auto mt-6 max-w-7xl px-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/[0.05] bg-white/[0.03] px-6 py-4 backdrop-blur-xl">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <div className="h-2 w-2 rounded-full bg-violet-400" />

            <h1 className="text-lg font-semibold tracking-tight text-white">
              Genora AI
            </h1>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/about"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              About
            </Link>

            <Link
              href="/pricing"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Pricing
            </Link>

            <Link
              href="/dashboard"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Dashboard
            </Link>

            <Link
              href="/contact"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() =>
              setMobileMenu(!mobileMenu)
            }
            className="flex items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] p-2 md:hidden"
          >
            {mobileMenu ? (
              <X
                size={20}
                className="text-white"
              />
            ) : (
              <Menu
                size={20}
                className="text-white"
              />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="mt-3 rounded-2xl border border-white/[0.05] bg-[#0b0b0b]/95 p-6 backdrop-blur-2xl md:hidden">
            <div className="flex flex-col gap-5 text-gray-300">
              <Link href="/about">
                About
              </Link>

              <Link href="/pricing">
                Pricing
              </Link>

              <Link href="/dashboard">
                Dashboard
              </Link>

              <Link href="/contact">
                Contact
              </Link>

              <Link href="/privacy">
                Privacy
              </Link>

              <Link href="/terms">
                Terms
              </Link>

              <Link href="/">
                Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}