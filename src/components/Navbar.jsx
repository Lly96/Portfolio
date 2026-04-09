import React, { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/70 backdrop-blur-md border-b border-white/5 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4 mx-auto max-w-5xl">
        <h1 className="text-2xl font-extrabold tracking-tighter text-cyan-400">
          Fachri.
        </h1>
        
        <div className="hidden md:flex gap-8 text-sm font-semibold text-slate-400">
          <a href="#about" className="hover:text-cyan-400 transition-colors">Keahlian</a>
          <a href="#Projek" className="hover:text-cyan-400 transition-colors">Proyek</a>
        </div>

        <button 
          className="md:hidden text-slate-400 hover:text-cyan-400 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex flex-col gap-4 shadow-xl">
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-cyan-400">Keahlian</a>
          <a href="#Projek" onClick={() => setIsMenuOpen(false)} className="text-base font-medium text-slate-300 hover:text-cyan-400">Proyek</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;