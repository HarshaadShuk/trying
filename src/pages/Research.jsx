import React from 'react'
export default function Research(){
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-slate-800/40 p-6 rounded-xl">
        <h2 className="text-2xl font-bold text-white">Research</h2>
        <section className="mt-4">
          <h3 className="text-white font-semibold">Current focus</h3>
          <p className="text-slate-300 mt-2">Numerical methods for GR, black hole perturbation theory, and GW signal intuition.</p>
        </section>

        <section className="mt-4">
          <h3 className="text-white font-semibold">Reading list</h3>
          <ul className="text-slate-300 list-disc list-inside mt-2">
            <li>Carroll — Spacetime and Geometry (selected chapters)</li>
            <li>Selected GR & GW papers</li>
            <li>Numerical relativity starter guides</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
