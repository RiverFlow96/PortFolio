import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import messages from "./messages.json";
import portfolio from "../data/portfolio.json";

export type Language = "en" | "es";
const key = "riverflow-language";
const dictionary: Record<string, string> = messages;
const translate = (language: Language, value: string) => language === "es" ? value : dictionary[value] ?? value;
const LanguageContext = createContext({ language: "en" as Language, setLanguage: (_value: Language) => {}, t: (value: string) => translate("en", value) });
const title = { en: "RiverFlow | Full-stack web product development", es: "RiverFlow | Desarrollo de productos web full stack" };
const description = { en: "Yordany Almeda Riveron builds applications for sales, operations, and customer service, from the interface to the API and data.", es: "Yordany Almeda Riveron desarrolla aplicaciones para ventas, operaciones y atención al cliente, desde la interfaz hasta la API y los datos." };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (window.location.pathname.replace(/\/$/, "").endsWith("/es")) return "es";
    try { return localStorage.getItem(key) === "es" ? "es" : "en"; } catch { return "en"; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, language); } catch { /* storage can be unavailable */ }
    const base = import.meta.env.BASE_URL;
    const localizedPath = base + (language === "es" ? "es/" : "");
    if (location.pathname !== localizedPath) {
      history.replaceState(history.state, "", localizedPath + location.search + location.hash);
    }
    const canonical = "https://riverflow.dpdns.org/" + (language === "es" ? "es/" : "");
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
    document.documentElement.lang = language;
    document.title = title[language];
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      document.querySelector(selector)?.setAttribute("content", description[language]);
    }
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      document.querySelector(selector)?.setAttribute("content", title[language]);
    }
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", language === "en" ? "en_US" : "es_ES");
    document.querySelector('meta[property="og:image:alt"]')?.setAttribute("content", language === "en" ? "FreeMarket screenshot, RiverFlow's featured project" : "Captura de FreeMarket, proyecto destacado de RiverFlow");
    const script = document.querySelector('script[type="application/ld+json"]');
    if (script?.textContent) {
      const schema = JSON.parse(script.textContent);
      schema.jobTitle = language === "en" ? "Full-stack developer" : "Desarrollador full stack";
      schema.description = description[language];
      schema.knowsAbout = ["React", "TypeScript", "Python", "Django", "PostgreSQL", language === "en" ? "Software automation" : "Automatización de software"];
      script.textContent = JSON.stringify(schema);
    }
  }, [language]);
  return <LanguageContext.Provider value={{ language, setLanguage, t: value => translate(language, value) }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
function localize<T>(value: T): T {
  if (typeof value === "string") return translate("en", value) as T;
  if (Array.isArray(value)) return value.map(localize) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k,v]) => [k, localize(v)])) as T;
  return value;
}
const englishPortfolio = localize(portfolio);
export function useLocalizedPortfolio() {
  return useLanguage().language === "en" ? englishPortfolio : portfolio;
}
