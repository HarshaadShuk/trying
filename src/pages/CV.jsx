import React from 'react'
export default function CV(){
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-slate-800/40 p-6 rounded-xl shadow-xl">
        <h2 className="text-2xl font-bold text-white">Curriculum Vitae</h2>
        <p className="text-slate-300 mt-2">Education, interests and an embedded resume.</p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-white">Education</h3>
            <ul className="text-slate-300 mt-2 list-disc list-inside">
              <li>Integrated BS–MS, IISER Kolkata — 2023–2028</li>
              <li>Higher Secondary: Govt. HSS Karunagappally — 2022</li>
            </ul>

            <h3 className="text-lg font-semibold text-white mt-4">Interests</h3>
            <ul className="text-slate-300 mt-2 list-disc list-inside">
              <li>Gravitational physics, cosmology, astrophysics</li>
              <li>Quantum mechanics & theoretical physics</li>
            </ul>

            <h3 className="text-lg font-semibold text-white mt-4">Activities</h3>
            <ul className="text-slate-300 mt-2 list-disc list-inside">
              <li>Member, Singularity (astronomy club)</li>
              <li>IISM 2023 — Basketball team representative</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Resume</h3>
            <iframe src="/assets/resume.pdf#view=Fit" title="Resume" className="w-full h-96 rounded border border-slate-700"></iframe>
            <div className="mt-3"><a className="px-3 py-2 rounded bg-accent text-slate-900" href="/assets/resume.pdf">Download resume</a></div>
          </div>
        </div>
      </div>
    </main>
  )
}
