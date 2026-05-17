export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
      <div className="text-center">
        {/* Spinner */}
        <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-white/10 border-t-violet-500" />

        <h2 className="mt-8 text-3xl font-bold">
          Loading Genora AI
        </h2>

        <p className="mt-4 text-gray-500">
          Preparing your AI experience...
        </p>
      </div>
    </main>
  )
}