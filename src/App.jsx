import React from 'react';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import Skills from './components/Skills';
import Projek from './components/Projek';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="relative min-h-screen bg-slate-950 font-sans text-slate-300 selection:bg-cyan-500/30 selection:text-cyan-200 scroll-smooth overflow-hidden">
      
      {/* Efek Cahaya Neon di Latar Belakang */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-600 rounded-full mix-blend-screen filter blur-[128px] opacity-20 z-0 pointer-events-none"></div>
      <div className="absolute top-[20%] right-[-5%] w-96 h-96 bg-fuchsia-600 rounded-full mix-blend-screen filter blur-[128px] opacity-20 z-0 pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-violet-600 rounded-full mix-blend-screen filter blur-[128px] opacity-20 z-0 pointer-events-none"></div>

      <div className="relative z-10">
        <Navbar />
        <Profile />
        <Skills />
        <Projek />
        <Footer />
      </div>
      
    </div>
  );
};

export default App;