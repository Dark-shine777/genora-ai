import Navbar from '@/components/Navbar'

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <Navbar />

      <div className="mx-auto mt-24 max-w-4xl">
        <div className="rounded-[40px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-xl">
          <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
            🔒 Privacy Policy
          </div>

          <h1 className="mt-8 text-5xl font-black tracking-[-0.06em]">
            Your Privacy Matters
          </h1>

          <p className="mt-8 text-lg leading-9 text-gray-400">
            Genora AI values your privacy and is committed to protecting
            your personal information and generated content.
          </p>

          <div className="mt-14 space-y-12">
            <div>
              <h2 className="text-2xl font-bold">
                Information We Collect
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                We may collect account details, prompts, generated content,
                usage analytics, and authentication information to improve
                our platform and user experience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Authentication & Security
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                Authentication is securely handled through Supabase Auth.
                We use industry-standard technologies to protect user data.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                AI Generated Content
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                Generated content may be temporarily stored to improve user
                experience and dashboard history functionality.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Cookies & Analytics
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                We may use cookies and analytics tools to understand
                performance, improve responsiveness, and optimize the
                platform experience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Contact
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                For privacy concerns or data requests, contact the Genora AI
                support team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}