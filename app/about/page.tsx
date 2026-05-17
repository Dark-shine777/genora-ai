import {
  Sparkles,
  Rocket,
  ShieldCheck,
} from 'lucide-react'

export default function AboutPage() {
  const features = [
    {
      title: 'AI Powered',
      desc: 'Generate captions, hooks, hashtags, and bios instantly using modern AI.',
      icon: Sparkles,
    },

    {
      title: 'Built For Creators',
      desc: 'Designed for influencers, startups, brands, and creators.',
      icon: Rocket,
    },

    {
      title: 'Secure Platform',
      desc: 'Your generations and account data are securely stored with Supabase.',
      icon: ShieldCheck,
    },
  ]

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-6 py-20 text-white">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.14),transparent_40%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400 backdrop-blur-xl">
            ✨ About Genora AI
          </div>

          <h1 className="mt-8 text-6xl font-black tracking-[-0.06em] md:text-8xl">
            Built For The
            <br />
            Future Of Content
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-500">
            Genora AI helps creators, startups, and brands generate high-performing content faster using modern artificial intelligence.
          </p>
        </div>

        {/* Features */}
        <div className="mt-24 grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.title}
                className="rounded-[32px] border border-white/[0.05] bg-white/[0.03] p-8 backdrop-blur-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                  <Icon size={24} />
                </div>

                <h2 className="mt-6 text-2xl font-bold">
                  {feature.title}
                </h2>

                <p className="mt-4 leading-8 text-gray-500">
                  {feature.desc}
                </p>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-28 rounded-[40px] border border-white/[0.05] bg-white/[0.03] p-10 text-center backdrop-blur-xl">
          <h2 className="text-4xl font-black">
            Create Smarter With AI
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-500">
            From viral captions to creator bios, Genora AI simplifies the entire content creation workflow.
          </p>

          <a
            href="/"
            className="mt-10 inline-flex rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-8 py-4 font-semibold transition hover:opacity-90"
          >
            Start Creating
          </a>
        </div>
      </div>
    </main>
  )
}