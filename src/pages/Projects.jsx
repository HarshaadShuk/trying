import React from 'react'
export default function Projects(){
  const PROJECTS = [
    {name:'Geodesic-sim', desc:'Python integrator for Schwarzschild geodesics (Jupyter + scripts)'},
    {name:'GW-features', desc:'Analysis pipeline for simulated gravitational-wave signals'},
    {name:'Notes-templates', desc:'LaTeX & Typst templates for polished physics notes'}
  ]
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="bg-slate-800/40 p-6 rounded-xl">
        <h2 className="text-2xl font-bold text-white">Projects</h2>
        <p className="text-slate-300 mt-2">Research-oriented projects and repo links.</p>
        <ul className="mt-4 space-y-3">
          {PROJECTS.map(p=>(
            <li key={p.name} className="p-3 bg-slate-700/30 rounded flex items-center justify-between">
              <div>
                <div className="text-white font-semibold">{p.name}</div>
                <div className="text-slate-300 text-sm">{p.desc}</div>
              </div>
              <div><a href="#" className="text-blue-300 text-sm">Repo →</a></div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
