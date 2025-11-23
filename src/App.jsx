import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import Home from './pages/Home.jsx'
import CV from './pages/CV.jsx'
import Notes from './pages/Notes.jsx'
import Projects from './pages/Projects.jsx'
import Research from './pages/Research.jsx'
import Contact from './pages/Contact.jsx'

function Nav() {
  const active = ({ isActive }) => isActive ? 'text-white bg-accent/90 px-3 py-2 rounded' : 'text-slate-300 px-3 py-2 rounded hover:bg-slate-700/30'
  return (
    <header className="bg-gradient-to-b from-slate-900 to-slate-800 border-b border-slate-700">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-slate-900">HS</div>
          <div>
            <div className="text-white font-semibold">Harshaad Shukoor</div>
            <div className="text-slate-400 text-sm">3rd-year BS–MS • Physics & Math • IISER Kolkata</div>
          </div>
        </div>

        <nav className="flex gap-2">
          <NavLink to="/" className={active}>Home</NavLink>
          <NavLink to="/cv" className={active}>CV</NavLink>
          <NavLink to="/notes" className={active}>Notes</NavLink>
          <NavLink to="/projects" className={active}>Projects</NavLink>
          <NavLink to="/research" className={active}>Research</NavLink>
          <NavLink to="/contact" className={active}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default function App(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-200">
      <Nav />
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ duration: 0.4 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cv" element={<CV />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/research" element={<Research />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.div>
      <footer className="max-w-5xl mx-auto px-6 py-6 text-sm text-slate-400">Built for Harshaad — minimal, research-first, polished.</footer>
    </div>
  )
}
