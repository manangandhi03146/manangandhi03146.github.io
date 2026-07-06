import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AuroraBackground from './components/AuroraBackground';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[#0b0b0d] tracking-[-0.02em]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-gray-900"
      >
        Skip to main content
      </a>
      <Navbar />
      <Hero />
      <main id="main" className="relative isolate overflow-hidden bg-[#0b0b0d]">
        <AuroraBackground />
        <div className="relative z-10">
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
          <Footer />
        </div>
      </main>
    </div>
  );
}
