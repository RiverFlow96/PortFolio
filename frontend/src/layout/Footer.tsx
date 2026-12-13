import { useLanguage } from "../i18n/Language";
import { ArrowUp, Code2 } from "lucide-react";
export function Footer() {
  const { t } = useLanguage();
  return <footer><div className="container-main">
    <span><Code2 /> RiverFlow © {new Date().getFullYear()}</span>
    <a href="#">{t("Volver arriba")} <ArrowUp size={16} /></a>
  </div></footer>;
}
