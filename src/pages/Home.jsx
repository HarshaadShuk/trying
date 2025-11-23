import React from 'react'
import { Link } from 'react-router-dom'
export default function Home(){
  const skills = ['Python','LaTeX','Typst','MATLAB','Data Analysis']
  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <section className="grid md:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2 bg-slate-800/40 p-6 rounded-xl shadow-xl">
          <h1 className="text-3xl font-bold text-white">Hello — I’m Harshaad</h1>
          <p className="text-slate-300 mt-3">Third-year BS–MS student at IISER Kolkata. I focus on gravitational physics, quantum mechanics and astrophysics. I build small, reproducible projects and write clear notes.</p>

          <div className="mt-5 flex gap-3">
            <Link to="/cv" className="px-4 py-2 rounded bg-accent text-slate-900 font-semibold">View CV</Link>
            <a href="/assets/resume.pdf" className="px-4 py-2 rounded border border-slate-700 text-slate-300">Download Resume</a>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-700/30 rounded">
              <h3 className="font-semibold text-white">Research interests</h3>
              <ul className="text-slate-300 mt-2 list-disc list-inside">
                <li>Gravitational physics & GR</li>
                <li>Cosmology & CMB</li>
                <li>Quantum Mechanics</li>
              </ul>
            </div>

            <div className="p-4 bg-slate-700/30 rounded">
              <h3 className="font-semibold text-white">Skills</h3>
              <div className="flex gap-2 flex-wrap mt-2">
                {skills.map(s=>(
                  <span key={s} className="text-sm px-2 py-1 rounded bg-slate-800/60 text-blue-100">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside className="bg-slate-800/50 p-4 rounded-xl">
          <h4 className="text-white font-semibold">Quick facts</h4>
          <dl className="mt-3 text-slate-300 text-sm space-y-2">
            <div><dt className="font-medium">Degree</dt><dd>Integrated BS–MS, IISER Kolkata (expected 2028)</dd></div>
            <div><dt className="font-medium">Location</dt><dd>Kerala, India</dd></div>
            <div><dt className="font-medium">Activities</dt><dd>Singularity (astronomy club), IISM 2023 basketball team</dd></div>
          </dl>
        </aside>
      </section>

      <section className="mt-8 bg-slate-800/30 p-4 rounded">
        <h3 className="text-white font-semibold">Latest notes</h3>
        <ul className="mt-3 text-slate-300 list-disc list-inside">
          <li><Link to="/notes#symmetry" className="text-blue-300 hover:underline">On symmetry in physics</Link></li>
          <li><Link to="/notes#numrel" className="text-blue-300 hover:underline">Numerical relativity — first steps</Link></li>
          <li><Link to="/notes#cmb" className="text-blue-300 hover:underline">CMB: A quick intuition</Link></li>
        </ul>
      </section>
    </main>
  )
}
