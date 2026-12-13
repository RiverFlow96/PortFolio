import { useLanguage } from "../i18n/Language";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { Navbar } from "../layout/Navbar";
import { Footer } from "../layout/Footer";
import { Hero } from "../sections/Hero";
import { Services } from "../sections/Services";
import { About } from "../sections/About";
import { HowIWork } from "../sections/HowIWork";
import { TechStack } from "../sections/TechStack";
import { Projects } from "../sections/Projects";
import { Contact } from "../sections/Contact";

export function HomePage() {
  const { t } = useLanguage();
  const mainRef = useRef<HTMLElement>(null);
  useScrollReveal(mainRef);
  return (
    <div className="river">
      <a href="#main-content" className="rf-skip">{t("Saltar al contenido")}</a>
      <Navbar />
      <main ref={mainRef} id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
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
