import { FileBadge, GraduationCap, MapPin, Mail, Phone, ExternalLink } from "lucide-react";

export default function About() {
  const education = [
    {
      degree: "B.Tech - CSE",
      school: "IES College of Technology, Bhopal",
      score: "CGPA: 7.7",
      year: "2026",
    },
    {
      degree: "XII (CBSE)",
      school: "St. Joseph’s co-ed school, Bhopal",
      score: "80%",
      year: "2022",
    },
    {
      degree: "X (CBSE)",
      school: "St. Joseph’s co-ed school, Bhopal",
      score: "81%",
      year: "2020",
    },
  ];

  const techSkills = [
    "Java", "Python", "C++", "C", 
    "React.js", "JavaScript", "Next.js", "TypeScript",
    "Node.js", "Express.js", 
    "MongoDB", "Oracle",
    "Tailwind CSS", "HTML/CSS", 
    "Git & GitHub", "Figma"
  ];

  const softSkills = [
    "Teamwork & Collaboration",
    "Time Management",
    "Leadership",
    "Effective Communication",
    "Critical Thinking",
    "Interpersonal Skills"
  ];

  const achievements = [
    "National Cadet Corps | Army Wing (C CERTIFICATE) | Grade: A",
    "Deloitte Australia Technology Job Simulation",
    "NPTEL – Foundation Of Cloud IOT Edge ML",
    "Java Internship Program – Coding Thinker",
    "Coordinator and Volunteer – College Events",
    "Event Anchoring (Emcee) – Public speaking & crowd management"
  ];

  return (
    <section id="about" className="bg-[#121212] py-32 px-6 md:px-12 lg:px-24 w-full text-white relative z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        
        {/* Objective & Quick Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">About Me</h2>
            <div className="w-16 h-1 bg-white/20 mb-8 rounded-full" />
            
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                A motivated and enthusiastic B.Tech graduate with strong interpersonal, communication, and coordination skills. 
              </p>
              <p>
                Eager to contribute to a growth-oriented organization by supporting team objectives, building professional relationships, and delivering value through dedication and a results-driven approach.
              </p>
            </div>
            
            <div className="mt-12 space-y-4">
              <a href="mailto:yash.rajput2194@gmail.com" className="flex items-center gap-4 text-white/70 hover:text-white transition-colors">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><Mail size={18} /></div>
                yash.rajput2194@gmail.com
              </a>
              <div className="flex items-center gap-4 text-white/70">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><Phone size={18} /></div>
                (+91) 9926391141
              </div>
              <div className="flex items-center gap-4 text-white/70">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10"><MapPin size={18} /></div>
                Bhopal, Madhya Pradesh
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 relative overflow-hidden">
             
             {/* Education Block */}
             <div className="mb-16">
               <h3 className="flex items-center gap-3 text-2xl font-semibold mb-8 tracking-tight">
                 <GraduationCap className="text-white/50" /> Education
               </h3>
               <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[5px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
                  {education.map((edu, idx) => (
                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-3 h-3 rounded-full border-2 border-white/30 bg-[#121212] group-hover:bg-white group-hover:border-white transition-colors shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2" />
                      <div className="w-[calc(100%-2rem)] md:w-[calc(50%-2rem)] p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-lg">{edu.degree}</h4>
                          <span className="text-sm font-mono text-white/40">{edu.year}</span>
                        </div>
                        <p className="text-white/60 text-sm mb-2">{edu.school}</p>
                        <p className="text-white/80 text-sm font-medium border border-white/10 inline-block px-3 py-1 rounded-full bg-white/5">{edu.score}</p>
                      </div>
                    </div>
                  ))}
               </div>
             </div>

             {/* Certifications & Achievements */}
             <div>
               <h3 className="flex items-center gap-3 text-2xl font-semibold mb-6 tracking-tight">
                 <FileBadge className="text-white/50" /> Achievements & Certificates
               </h3>
               <ul className="space-y-4">
                 {achievements.map((ach, idx) => (
                   <li key={idx} className="flex gap-4 text-white/70 text-sm leading-relaxed p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                     <span className="text-white/40 mt-1"><ExternalLink size={14} /></span>
                     {ach}
                   </li>
                 ))}
               </ul>
             </div>

          </div>
        </div>

        {/* Skills Bento */}
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-12 text-center md:text-left">Arsenal & Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Tech Skills */}
            <div className="p-8 md:p-12 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors">
               <h3 className="text-2xl font-semibold mb-8 text-white/90">Technical Expertise</h3>
               <div className="flex flex-wrap gap-3">
                 {techSkills.map((skill, idx) => (
                   <span key={idx} className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm hover:bg-white/10 transition-colors cursor-default backdrop-blur-md">
                     {skill}
                   </span>
                 ))}
               </div>
            </div>

            {/* Soft Skills & Hobbies */}
            <div className="flex flex-col gap-8">
              <div className="p-8 md:p-12 rounded-3xl bg-white/[0.03] border border-white/10 hover:border-white/20 transition-colors flex-1">
                 <h3 className="text-2xl font-semibold mb-8 text-white/90">Soft Skills</h3>
                 <div className="flex flex-wrap gap-3">
                   {softSkills.map((skill, idx) => (
                     <span key={idx} className="px-5 py-2.5 rounded-xl border border-white/10 border-dashed text-white/70 text-sm cursor-default">
                       {skill}
                     </span>
                   ))}
                 </div>
              </div>
              
              <div className="p-8 md:p-8 rounded-3xl bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 hover:border-white/20 transition-colors">
                 <h3 className="text-lg font-semibold mb-4 text-white/90">Beyond Code (Hobbies)</h3>
                 <p className="text-white/60 tracking-wide text-sm font-light">
                   Photography &nbsp;•&nbsp; Dance &nbsp;•&nbsp; Fitness & Athletic Activities
                 </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
