import { ArrowUp, Code2 } from "lucide-react";
export function Footer() {
  return <footer><div className="container-main">
    <span><Code2 /> RiverFlow © {new Date().getFullYear()}</span>
    <a href="#">Volver arriba <ArrowUp size={16} /></a>
  </div></footer>;
}
