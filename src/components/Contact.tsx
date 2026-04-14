"use client";

import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#050505] py-32 px-6 md:px-12 lg:px-24 w-full text-white relative z-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        {/* Left Column: Info */}
        <div className="flex flex-col justify-center">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Let's Talk.</h2>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-lg mb-12">
            Whether you have a project in mind, want to discuss tech, or just want to say hi, my inbox is always open.
          </p>

          <div className="space-y-8">
            <div className="flex items-center gap-6 group cursor-default">
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-white/40 text-sm font-mono tracking-widest uppercase mb-1">Email</p>
                <p className="text-lg">yash.rajput2194@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-default">
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-white/40 text-sm font-mono tracking-widest uppercase mb-1">Phone</p>
                <p className="text-lg">(+91) 9926391141</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group cursor-default">
              <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-white/40 text-sm font-mono tracking-widest uppercase mb-1">Location</p>
                <p className="text-lg">Bhopal, Madhya Pradesh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="bg-white/[0.02] border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-md">
          <form 
            className="flex flex-col gap-6"
            onSubmit={(e) => {
              e.preventDefault();
              // Simulating form open via action, but building UI first.
              const formData = new FormData(e.currentTarget);
              const name = formData.get('name');
              const message = formData.get('message');
              window.location.href = `mailto:yash.rajput2194@gmail.com?subject=Portfolio Contact from ${name}&body=${message}`;
            }}
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-white/50 text-sm ml-1 tracking-wide">Name</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                required
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors"
                placeholder="John Doe"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-white/50 text-sm ml-1 tracking-wide">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                required
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-white/50 text-sm ml-1 tracking-wide">Message</label>
              <textarea 
                id="message" 
                name="message"
                required
                rows={5}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-white/40 transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <button 
              type="submit"
              className="mt-4 bg-white text-black font-semibold text-lg py-4 rounded-xl hover:bg-white/90 transition-colors active:scale-[0.98]"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
