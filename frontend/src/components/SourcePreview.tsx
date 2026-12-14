import { useLanguage } from "../i18n/Language";
import { useEffect, useState, type PointerEvent } from "react";
import { ArrowUpRight, Github, Play, Pause, RotateCcw } from "lucide-react";
import { SiTypescript, SiPython } from "react-icons/si";
import files from "../data/freeMarket.json";
import data from "../data/portfolio.json";

const revision = "d45f8aab6ca1bf6b25f626adfae63f4f2501a17f";

function highlight(line: string) {
  if (line.trimStart().startsWith("#")) return <span className="comment">{line}</span>;
  return line.split(/(["'`][^"'`]*["'`]|\b(?:const|if|new|def|self|None)\b|\w+(?=\())/g)
    .map((part, i) => {
      if (!(i % 2)) return part;
      const tone = /^["'`]/.test(part) ? "literal" : /^(const|if|new|def|self|None)$/.test(part) ? "keyword" : "call";
      return <span key={i} className={tone}>{part}</span>;
    });
}


function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || !matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
  const node = event.currentTarget;
  const rect = node.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  node.style.setProperty("--tilt", `rotateX(${-y * 5}deg) rotateY(${x * 6}deg)`);
}

export function SourcePreview() {
  const { t } = useLanguage();
  const walkthrough = [
  { file: 0, start: 290, end: 293, text: t("React prepara la búsqueda") },
  { file: 0, start: 294, end: 297, text: t("React construye la URL") },
  { file: 0, start: 299, end: 300, text: t("React solicita los productos") },
  { file: 1, start: 28, end: 31, text: t("Django prepara la consulta") },
  { file: 1, start: 34, end: 34, text: t("Django lee el término de búsqueda") },
  { file: 1, start: 35, end: 36, text: t("Django filtra por nombre") },
];

  const [active, setActive] = useState(0);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const frame = walkthrough[step];
  const selected = frame?.file ?? active;
  const { line, lines, path } = files[selected];
  const finished = step === walkthrough.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (finished) setPlaying(false);
      else setStep(step + 1);
    }, 2100);
    return () => window.clearTimeout(timer);
  }, [playing, step, finished]);

  function togglePlayback() {
    if (!playing && (!frame || finished)) setStep(0);
    setPlaying(!playing);
  }

  function selectFile(index: number) {
    setPlaying(false);
    setStep(-1);
    setActive(index);
  }

  const project = data.projects[0];
  const source = project.github + "/blob/" + revision + "/" + path + "#L" + line + "-L" + (line + lines.length - 1);
  return (
    <aside className="editor" onPointerMove={tilt}
      onPointerLeave={event => event.currentTarget.style.removeProperty("--tilt")} aria-label={t("Código de la búsqueda de productos")}>
      <div className="editor-top"><i aria-hidden="true" />{project.title} / {t("Búsqueda de productos")}</div>
      <div className="files">
        {files.map(({file}, i) => (
          <button key={file} aria-pressed={selected === i} onClick={() => selectFile(i)}>
            {i ? <SiPython color="#ffda73" /> : <SiTypescript color="#72adff" />}{file}
          </button>
        ))}
      </div>
      <pre key={path} aria-label={path}><code>{lines.map((row, i) =>
        <span className="source-row" key={i}
          data-highlight={frame && line + i >= frame.start && line + i <= frame.end}
          style={{animationDelay: i * 45 + "ms"}}><span aria-hidden="true">{line+i}</span><span>{highlight(row)}</span></span>
      )}</code></pre>
      <button className="walkthrough" onClick={togglePlayback}>
        {playing ? <Pause size={16}/> : finished ? <RotateCcw size={16}/> : <Play size={16}/>}
        <span>{playing ? t("Pausar") : finished ? t("Repetir") : frame ? t("Continuar") : t("Ver flujo de búsqueda")}</span>
        <span aria-live="polite">{frame ? frame.text : "React → Django"}</span>
      </button>
      <div className="source-bottom">
        <span>{selected ? "Django REST" : "React"}</span>
        <a href={source} target="_blank" rel="noopener noreferrer"><Github size={15}/> {t("Ver en GitHub")} <ArrowUpRight size={15}/></a>
      </div>
    </aside>
  );
}
