export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#050505] px-6 py-20 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-[40px] border border-white/[0.05] bg-white/[0.03] p-10 backdrop-blur-xl">
          <h1 className="text-5xl font-black">
            Privacy Policy
          </h1>

          <p className="mt-6 leading-8 text-gray-400">
            Genora AI values your privacy and is committed to protecting your data.
          </p>

          <div className="mt-10 space-y-10">
            <div>
              <h2 className="text-2xl font-bold">
                Information We Collect
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                We may collect account information, AI prompts, generated content,
                and usage analytics to improve the platform experience.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Authentication
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                User authentication is securely handled through Supabase Auth.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Data Security
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                We implement security measures to protect user accounts and generated content.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Contact
              </h2>

              <p className="mt-4 leading-8 text-gray-500">
                For privacy concerns, contact Genora AI support.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}