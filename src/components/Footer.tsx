export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] py-12 px-6 border-t border-white/10 text-center relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6">
        <h2 className="text-3xl font-bold tracking-tighter text-white">Yash Rajput.</h2>
        <div className="flex items-center gap-6 text-sm text-white/50 mb-6">
          <a href="https://linkedin.com/in/yash-rajput21" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="mailto:yash.rajput2194@gmail.com" className="hover:text-white transition-colors">Email</a>
        </div>
        <p className="text-white/30 text-xs uppercase tracking-widest font-mono font-light">
          Built with Next.js & Framer Motion. 
        </p>
      </div>
    </footer>
  );
}
