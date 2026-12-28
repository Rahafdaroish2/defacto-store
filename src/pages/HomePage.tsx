
function HomePage() {
  return (
    <main className="min-h-screen bg-brand-white p-8 text-brand-black">
      <h1 className="mb-8 text-3xl font-bold">
        DeFacto Store
      </h1>

      <div className="space-y-4 rounded-xl border border-gray-200 p-6">
        <h2 className="text-xl font-semibold">
          Brand Colors
        </h2>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-lg bg-brand-black px-5 py-4 text-brand-white">
            Black
          </div>

          <div className="rounded-lg border border-gray-200 bg-brand-white px-5 py-4">
            White
          </div>

          <div className="rounded-lg bg-brand-cyan px-5 py-4 text-white">
            Cyan
          </div>

          <div className="rounded-lg bg-brand-gold px-5 py-4 text-white">
            Olive Gold
          </div>
        </div>

        <button className="rounded-lg bg-brand-cyan px-6 py-3 font-semibold text-white">
          Shop Now
        </button>
      </div>
    </main>
  )
}

export default HomePage
