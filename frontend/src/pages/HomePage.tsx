import { Navbar } from "../layout/Navbar";
import { Footer } from "../layout/Footer";
import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { HowIWork } from "../sections/HowIWork";
import { TechStack } from "../sections/TechStack";
import { Projects } from "../sections/Projects";
import { Contact } from "../sections/Contact";

export function HomePage() {
  return (
    <div className="rf-site min-h-screen">
      <a href="#main-content" className="rf-skip">Saltar al contenido</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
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
