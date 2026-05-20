export default function Admin(){
  return(
    <main className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Dashboard Admin
        </h1>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl">
            <h2 className="opacity-70">Total Suara</h2>
            <p className="text-4xl font-bold mt-4">0</p>
          </div>

          <div className="glass p-6 rounded-3xl">
            <h2 className="opacity-70">Token Used</h2>
            <p className="text-4xl font-bold mt-4">0</p>
          </div>

          <div className="glass p-6 rounded-3xl">
            <h2 className="opacity-70">Token Tersisa</h2>
            <p className="text-4xl font-bold mt-4">400</p>
          </div>
        </div>
      </div>
    </main>
  )
}