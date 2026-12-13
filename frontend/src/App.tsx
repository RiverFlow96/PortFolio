import { LanguageProvider } from "./i18n/Language";
import { Router } from "./router/router";

// Single-route static SPA: metadata is defined in index.html for non-JS crawlers.
export default function App(): JSX.Element {
  return <LanguageProvider><Router /></LanguageProvider>;
}
