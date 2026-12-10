import { Router } from "./router/router";

// Single-route static SPA: metadata is defined in index.html for non-JS crawlers.
export default function App(): JSX.Element {
  return <Router />;
}
