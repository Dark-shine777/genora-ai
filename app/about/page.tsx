import Navbar from '@/components/Navbar'

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <Navbar />

      <div className="mx-auto mt-24 max-w-4xl">
        <div className="rounded-[40px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-xl">
          <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
            ✨ About Genora AI
          </div>

          <h1 className="mt-8 text-5xl font-black tracking-[-0.06em]">
            Building The Future Of AI Content Creation
          </h1>

          <p className="mt-8 text-lg leading-9 text-gray-400">
            Genora AI is a modern AI-powered content generation platform
            built for creators, startups, influencers, marketers,
            entrepreneurs, and digital brands.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-500">
            Our mission is to help creators generate high-quality content
            faster using the power of artificial intelligence while
            maintaining premium aesthetics, simplicity, and performance.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-white/[0.05] bg-white/[0.02] p-6">
              <h3 className="text-xl font-semibold">
                AI Captions
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                Generate premium social media captions instantly.
              </p>
            </div>

            <div className="rounded-3xl border border-white/[0.05] bg-white/[0.02] p-6">
              <h3 className="text-xl font-semibold">
                Viral Hooks
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                Create scroll-stopping hooks for reels and videos.
              </p>
            </div>

            <div className="rounded-3xl border border-white/[0.05] bg-white/[0.02] p-6">
              <h3 className="text-xl font-semibold">
                Smart Bios
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                Build aesthetic creator bios powered by AI.
              </p>
            </div>
          </div>

          <div className="mt-16 rounded-3xl border border-violet-500/20 bg-violet-500/10 p-8">
            <h2 className="text-2xl font-bold">
              Why Genora AI?
            </h2>

            <p className="mt-4 leading-8 text-gray-300">
              Most AI tools focus only on functionality. Genora AI focuses
              on both functionality and premium user experience — combining
              modern SaaS aesthetics with powerful AI generation workflows.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}