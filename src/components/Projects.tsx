export default function Projects() {
  const projects = [
    {
      title: "SCAM SHIELD",
      role: "AI & Full Stack Developer",
      desc: "An AI-powered platform for real-time detection of suspicious messages, emails, and URLs, providing risk scores and clear insights with a 3-layer system combining rule-based detection, live URL threat scanning, and LLM-based analysis.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Groq/LLaMA 70B", "VirusTotal API", "Supabase"],
      link: "https://scamshield-beta.vercel.app/"
    },
    {
      title: "COUNCIL CONNECT",
      role: "Full Stack Developer",
      desc: "A one-step platform for students to engage with college events, elections, and the student council – designed to encourage leadership, transparency, and student empowerment.",
      tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "TanStack Query"],
      link: "https://scies.vercel.app"
    }
  ];

  return (
    <section id="projects" className="bg-[#0a0a0a] py-32 px-6 md:px-12 lg:px-24 w-full text-white relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h3 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-white">Featured Projects</h3>
          <p className="text-white/50 max-w-2xl text-lg">A selection of my recent work in web development and AI integration.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group relative flex flex-col justify-between p-8 md:p-12 min-h-[450px] rounded-3xl bg-white/[0.03] backdrop-blur-xl border border-white/10 transition-all duration-500 hover:bg-white/[0.08] hover:border-white/20 overflow-hidden hover:shadow-[0_0_60px_rgba(255,255,255,0.05)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <p className="text-white/50 text-sm tracking-widest uppercase mb-4 font-mono">
                  {project.role}
                </p>
                <h4 className="text-3xl md:text-4xl font-semibold mb-6 tracking-tight">{project.title}</h4>
                <p className="text-white/70 text-lg leading-relaxed max-w-lg mb-8">
                  {project.desc}
                </p>
              </div>

              <div className="relative z-10 mt-auto">
                <div className="flex flex-wrap gap-2.5 mb-8">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-4 py-1.5 rounded-full border border-white/10 text-xs md:text-sm text-white/80 bg-white/5 backdrop-blur-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium tracking-widest uppercase text-white hover:text-white/70 transition-colors border-b border-white/30 pb-1">
                  View Project <span className="text-xl">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
