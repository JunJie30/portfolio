import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* Section dividers */}
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="border-t border-slate-800/60" />
        </div>
        <About />
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="border-t border-slate-800/60" />
        </div>
        <Projects />
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="border-t border-slate-800/60" />
        </div>
        <Experience />
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <div className="border-t border-slate-800/60" />
        </div>
        <Contact />
      </main>
    </>
  );
}
