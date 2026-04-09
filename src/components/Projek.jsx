import React from 'react';

const Projek = () => {
  const ProjekList = [
    {
      id: 1,
      title: "TaskFlow",
      description: "Aplikasi manajemen tugas berbasis Kanban board yang memungkinkan pengguna mengatur proyek dan memindahkan kartu tugas secara dinamis.",
      tech: ["React.js", "Tailwind CSS", "Vite"],
      githubLink: "#",
      demoLink: "#"
    },
    {
      id: 2,
      title: "Aplikasi Cuaca Real-time",
      description: "Aplikasi web yang menampilkan informasi cuaca terkini berdasarkan lokasi pengguna dengan memanfaatkan integrasi REST API.",
      tech: ["JavaScript", "Fetch API", "Tailwind CSS"],
      githubLink: "#",
      demoLink: "#"
    }
  ];

  return (
    <section id="Projek" className="px-6 py-16 md:py-24 mx-auto max-w-5xl">
      <h2 className="text-2xl md:text-3xl font-bold mb-10 text-white flex items-center gap-3">
        <span className="w-8 h-1 bg-cyan-500 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"></span>
        Proyek Pilihan
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {ProjekList.map((project) => (
          <div key={project.id} className="group flex flex-col p-8 bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-3xl shadow-lg hover:bg-slate-900/80 hover:border-slate-700 hover:-translate-y-2 transition-all duration-300 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            
            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">{project.title}</h3>
            <p className="text-base text-slate-400 mb-8 leading-relaxed flex-grow">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((tech, index) => (
                <span key={index} className="text-xs font-semibold text-violet-300 bg-violet-950/30 border border-violet-800/30 px-3 py-1.5 rounded-lg">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-6 text-sm font-semibold border-t border-slate-800/50 pt-6 mt-auto">
              <a href={project.githubLink} className="flex items-center gap-1.5 text-slate-400 hover:text-cyan-400 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
                Kode
              </a>
              <a href={project.demoLink} className="flex items-center gap-1.5 text-slate-400 hover:text-fuchsia-400 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projek;