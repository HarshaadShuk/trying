import React from 'react'
const NOTES = [
  {id:'symmetry', title:'On symmetry in physics', body:'Why symmetry principles guide modern physics...' },
  {id:'numrel', title:'Numerical relativity — first steps', body:'Starter guide: integrators, toy models, plotting...' },
  {id:'cmb', title:'CMB: A quick intuition', body:'Linking early-universe physics to the CMB power spectrum.'},
]
export default function Notes(){
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-slate-800/40 p-6 rounded-xl">
        <h2 className="text-2xl font-bold text-white">Notes & Articles</h2>
        <p className="text-slate-300 mt-2">Short notes and reading reflections.</p>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {NOTES.map(n=>(
            <article key={n.id} className="p-4 rounded bg-slate-700/30">
              <h3 className="text-white font-semibold">{n.title}</h3>
              <p className="text-slate-300 mt-2 text-sm">{n.body}</p>
              <div className="mt-3"><a href="#" className="text-blue-300 text-sm">Read more →</a></div>
            </article>
          ))}
        </div>
      </div>
    </main>
  )
}
