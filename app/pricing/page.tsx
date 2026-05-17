import Navbar from '@/components/Navbar'

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <Navbar />

      <div className="mx-auto mt-24 max-w-6xl">
        <div className="text-center">
          <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
            ✨ Flexible Pricing
          </div>

          <h1 className="mt-8 text-6xl font-black tracking-[-0.06em]">
            Simple Pricing For Modern Creators
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-gray-500">
            Start free and upgrade when you need more powerful AI content generation.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {/* Free Plan */}
          <div className="rounded-[36px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-xl">
            <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-2 text-sm text-gray-400">
              Free
            </div>

            <h2 className="mt-8 text-5xl font-black">
              $0
            </h2>

            <p className="mt-4 text-gray-500">
              Perfect for getting started with AI content generation.
            </p>

            <div className="mt-10 space-y-5 text-gray-300">
              <div>✓ 20 AI generations/day</div>
              <div>✓ Caption generator</div>
              <div>✓ Hashtag generator</div>
              <div>✓ Basic dashboard</div>
              <div>✓ Community support</div>
            </div>

            <button className="mt-12 w-full rounded-2xl border border-white/[0.06] bg-white/[0.03] py-4 font-semibold transition hover:bg-white/[0.06]">
              Current Plan
            </button>
          </div>

          {/* Pro Plan */}
          <div className="relative overflow-hidden rounded-[36px] border border-violet-500/20 bg-gradient-to-b from-violet-500/10 to-transparent p-10 backdrop-blur-xl">
            <div className="absolute right-5 top-5 rounded-full bg-violet-500 px-4 py-1 text-xs font-semibold text-white">
              POPULAR
            </div>

            <div className="inline-flex rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
              Pro
            </div>

            <h2 className="mt-8 text-5xl font-black">
              $19
              <span className="text-lg text-gray-400">
                /month
              </span>
            </h2>

            <p className="mt-4 text-gray-300">
              Unlock premium AI tools for serious creators and brands.
            </p>

            <div className="mt-10 space-y-5 text-gray-200">
              <div>✓ Unlimited generations</div>
              <div>✓ Viral hook generator</div>
              <div>✓ Premium AI outputs</div>
              <div>✓ Advanced dashboard</div>
              <div>✓ Faster AI responses</div>
              <div>✓ Priority support</div>
            </div>

            <button className="mt-12 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 py-4 font-semibold transition hover:opacity-90">
              Upgrade To Pro
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}