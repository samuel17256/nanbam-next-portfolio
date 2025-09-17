"use client";

import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen flex  flex-col items-center justify-center overflow-hidden">
      <section id="home" className="min-h-screen flex items-center">
        <Hero />
      </section>

      <section id="about" className="min-h-screen flex items-center">
        <About />
      </section>

      <section
        id="projects"
        className="min-h-screen flex items-center"
      >
        <Projects />
      </section>

      <section id="contact"  className="min-h-screen flex items-center">
        <Contact />
      </section>
    </div>
  );
};

export default Home;
