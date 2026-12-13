import { useLanguage } from "../i18n/Language";
import { useState, useEffect } from "react";
import { Code2, Menu, X, ArrowUpRight } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

export function Navbar(): JSX.Element {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = ["projects", "about", "stack", "contact"];
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty("--rf-progress", String(max ? Math.min(1, y / max) : 0));
      setScrolled(y > 12);
      const threshold = Math.min(window.innerHeight * .35, 240);
      const active = sections.filter(id => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= threshold;
      });
      const lastActive = active[active.length - 1];
      setActiveSection(max > 0 && y >= max - 2 ? "contact" : lastActive || "");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      document.documentElement.style.removeProperty("--rf-progress");
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        document.getElementById("rf-mobile-menu-button")?.focus();
      }
    };
    window.addEventListener("keydown", handleEscape);
    const media = window.matchMedia("(min-width: 768px)");
    const handleResize = () => { if (media.matches) setMobileMenuOpen(false); };
    media.addEventListener("change", handleResize);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      media.removeEventListener("change", handleResize);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navItems: NavItem[] = [
    { label: t("Proyectos"), href: "#projects" },
    { label: t("Sobre mí"), href: "#about" },
    { label: t("Tecnologías"), href: "#stack" },
    { label: t("Contacto"), href: "#contact" },
  ];

  const handleNavClick = () => setMobileMenuOpen(false);

  const links = navItems.map(item => (
    <a key={item.href} href={item.href} onClick={handleNavClick}
      aria-current={activeSection === item.href.slice(1) ? "location" : undefined}>
      {item.label}{item.href === "#contact" && <ArrowUpRight size={17} />}
    </a>
  ));
  return (
    <header className={scrolled || mobileMenuOpen ? "solid" : ""}>
      <nav aria-label={t("Navegación principal")} className="container-main">
        <a href="#" className="brand" onClick={handleNavClick}><Code2 size={34} />RiverFlow</a>
        <div className="links">{links}</div>
        <div className="nav-controls">
          <div className="language-switch" role="group" aria-label={language === "en" ? "Language" : "Idioma"}>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" lang="es" aria-label="Español" aria-pressed={language === "es"} onClick={() => setLanguage("es")}>ES</button>
          </div>
          <button id="rf-mobile-menu-button" aria-expanded={mobileMenuOpen} aria-controls="mobile-links"
          aria-label={mobileMenuOpen ? t("Cerrar menú") : t("Abrir menú")} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
        </div>
      </nav>
      <nav aria-label={t("Navegación móvil")} id="mobile-links" hidden={!mobileMenuOpen}>{links}</nav>
    </header>
  );
}
