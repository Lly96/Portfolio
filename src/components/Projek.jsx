import React from 'react';

const Projek = () => {
  return (
    <section id="Projek" className="px-6 py-16 md:py-24 mx-auto max-w-5xl">
      
      <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white flex items-center gap-3">
        <span className="w-8 h-1 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></span>
        Proyek Pilihan
      </h2>

      {/* SINGLE PROJECT */}
      <div className="group flex flex-col p-8 bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-3xl shadow-lg hover:bg-slate-900/80 hover:border-slate-700 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
        
        {/* glow line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

        {/* TITLE */}
        <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
          Elist
        </h3>

        {/* DESCRIPTION */}
        <p className="text-base text-slate-400 leading-relaxed mb-6">
          Elist adalah aplikasi web yang memungkinkan pengguna untuk membuat dan mengelola daftar tugas harian mereka dengan mudah. Dengan antarmuka yang sederhana dan intuitif, Elist membantu pengguna tetap terorganisir dan produktif sepanjang hari.
        </p>

        {/* TECH STACK */}
        <div className="flex flex-wrap gap-2">
          <span className="text-xs font-semibold text-violet-300 bg-violet-950/30 border border-violet-800/30 px-3 py-1.5 rounded-lg">
            React.js
          </span>
          <span className="text-xs font-semibold text-violet-300 bg-violet-950/30 border border-violet-800/30 px-3 py-1.5 rounded-lg">
            Tailwind CSS
          </span>
          <span className="text-xs font-semibold text-violet-300 bg-violet-950/30 border border-violet-800/30 px-3 py-1.5 rounded-lg">
            Vite
          </span>
        </div>

      </div>

    </section>
  );
};

export default Projek;