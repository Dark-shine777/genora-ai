export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] px-6 text-white">
      <div className="max-w-2xl text-center">
        <div className="inline-flex rounded-full border border-white/[0.06] bg-white/[0.03] px-5 py-2 text-sm text-gray-400">
          404 Error
        </div>

        <h1 className="mt-8 text-7xl font-black tracking-[-0.06em]">
          Page Not Found
        </h1>

        <p className="mx-auto mt-8 max-w-xl text-lg leading-9 text-gray-500">
          The page you are looking for does not exist or may have been moved.
        </p>

        <a
          href="/"
          className="mt-10 inline-flex rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-500 px-8 py-4 font-semibold transition hover:opacity-90"
        >
          Back To Home
        </a>
      </div>
    </main>
  )
}