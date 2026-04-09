import React from 'react';

const Profile = () => {
  return (
    <header className="px-6 pt-32 pb-16 mx-auto max-w-5xl md:pt-40 md:pb-24 flex flex-col-reverse md:flex-row items-center gap-12">
      <div className="flex-1 text-center md:text-left mt-8 md:mt-0">
        <h2 className="inline-block px-4 py-1.5 mb-6 text-xs sm:text-sm font-bold tracking-widest text-cyan-300 uppercase bg-cyan-950/50 border border-cyan-800/50 rounded-full">
          Halo, perkenalkan saya
        </h2>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-4 text-cyan-400 leading-tight">
          Fachri
        </h1>
        
        <h3 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-400 mb-6">
          Frontend Web Developer.
        </h3>
        <p className="max-w-xl mx-auto md:mx-0 text-base sm:text-lg text-slate-400 leading-relaxed mb-8">
          Saya senang membangun antarmuka pengguna yang interaktif dan responsif, serta mengubah desain UI/UX menjadi pengalaman digital yang estetik dan berfungsi dengan baik.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a href="#Projek" className="px-8 py-3.5 font-bold text-slate-950 bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:-translate-y-0.5 transition-all duration-300 active:scale-95">
            Lihat Karya Saya
          </a>l
          <a href="#Footer" className="px-8 py-3.5 font-bold text-white bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-full hover:bg-slate-800 hover:border-slate-600 hover:-translate-y-0.5 transition-all duration-300 active:scale-95">
            Hubungi Saya
          </a>
        </div>
      </div>

      <div className="relative flex-shrink-0 group">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-fuchsia-500 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 animate-pulse"></div>
        <div className="relative w-48 h-48 md:w-72 md:h-72 rounded-full border-4 border-slate-800 shadow-xl overflow-hidden bg-slate-900 flex items-center justify-center">
          <img 
            src="https://ui-avatars.com/api/?name=Fachri&background=0f172a&color=22d3ee&size=512&font-size=0.3" 
            alt="Foto Profil Fachri" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Profile;