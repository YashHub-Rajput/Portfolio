import ScrollyCanvas from "@/components/ScrollyCanvas";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full relative bg-[#121212]">
      {/* 
        ScrollyCanvas will create a 500vh container and stick its canvas to the screen. 
        It plays the background sequence while scrolling. 
      */}
      <ScrollyCanvas />
      
      {/* 
        About section contains all education, skills, and qualifications.
      */}
      <About />
      
      {/* 
        Projects appears after the About section.
      */}
      <Projects />
      
      {/* Contact Form */}
      <Contact />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}
