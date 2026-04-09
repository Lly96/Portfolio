import React from 'react';

const Skills = () => {
  const skillsList = [
    "React.js", 
    "JavaScript (ES6+)", 
    "Tailwind CSS", 
    "HTML5 & CSS3", 
    "Git & GitHub",
    "Responsive Web Design"
  ];

  return (
    <section id="about" className="px-6 py-16 md:py-24 mx-auto max-w-5xl">
      <div className="bg-slate-900/50 backdrop-blur-lg border border-slate-800 p-8 md:p-12 rounded-3xl shadow-xl">
        <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white flex items-center gap-3">
          <span className="w-8 h-1 bg-fuchsia-500 rounded-full shadow-[0_0_10px_rgba(217,70,239,0.5)]"></span>
          Keahlian Teknis
        </h2>
        <div className="flex flex-wrap gap-3">
          {skillsList.map((skill, index) => (
            <span 
              key={index} 
              className="px-4 py-2 text-sm font-medium text-cyan-300 bg-cyan-950/30 border border-cyan-800/50 rounded-xl hover:bg-cyan-900/50 hover:-translate-y-1 hover:border-cyan-500/50 transition-all duration-300 cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;