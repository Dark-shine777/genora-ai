import Navbar from '@/components/Navbar'

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <Navbar />

      <div className="mx-auto mt-24 max-w-4xl">
        <div className="rounded-[40px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-xl">
          <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
            📜 Terms & Conditions
          </div>

          <h1 className="mt-8 text-5xl font-black tracking-[-0.06em]">
            Terms Of Service
          </h1>

          <p className="mt-8 text-lg leading-9 text-gray-400">
            By using Genora AI, you agree to the following terms and conditions.
          </p>

          <div className="mt-14 space-y-12">
            <div>
              <h2 className="text-2xl font-bold">
                Acceptable Usage
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                Users must not misuse the platform for illegal, abusive,
                harmful, or copyrighted content generation.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                AI Generated Content
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                AI-generated responses may not always be accurate. Users are
                responsible for reviewing generated content before publishing.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Account Responsibility
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                Users are responsible for maintaining account security and credentials.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Platform Updates
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                Genora AI may update features, pricing, and policies at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}