import { useRef } from "react";
import "../riverflow-editorial.css";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Navbar } from "../layout/Navbar";
import { Footer } from "../layout/Footer";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { HowIWork } from "../sections/HowIWork";
import { TechStack } from "../sections/TechStack";
import { Projects } from "../sections/Projects";
import { Contact } from "../sections/Contact";

export function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  useScrollReveal(mainRef);
  return (
    <div className="rf-site rf-editorial min-h-screen">
      <a href="#main-content" className="rf-skip">Saltar al contenido</a>
      <Navbar />
      <main ref={mainRef} id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <HowIWork />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
