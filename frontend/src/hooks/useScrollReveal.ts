import { useEffect } from "react";
import type { RefObject } from "react";

/**
 * One observer for all opt-in reveals. Nothing is hidden while waiting:
 * animations only start when an off-screen element enters the viewport.
 */
export function useScrollReveal(root: RefObject<HTMLElement>) {
  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const targets = Array.from(container.querySelectorAll<HTMLElement>("[data-rf-reveal]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    const show = (target: HTMLElement, animate = false) => {
      observer?.unobserve(target);
      target.dataset.rfRevealState = animate ? "animated" : "shown";
    };

    const configure = () => {
      observer?.disconnect();
      observer = undefined;
      if (motion.matches || !("IntersectionObserver" in window)) {
        targets.forEach(target => show(target));
        return;
      }

      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          if (target.dataset.rfRevealState !== "pending") continue;
          show(target, !motion.matches && !target.contains(document.activeElement));
        }
      }, { rootMargin: "0px 0px -5% 0px", threshold: 0.04 });

      for (const target of targets) {
        // Never replay a completed reveal, including when motion settings change.
        if (target.dataset.rfRevealState === "shown" || target.dataset.rfRevealState === "animated") continue;
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          show(target);
        } else {
          target.dataset.rfRevealState = "pending";
          observer.observe(target);
        }
      }
    };

    const handleFocus = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("[data-rf-reveal]");
      if (target && container.contains(target)) show(target);
    };

    configure();
    container.addEventListener("focusin", handleFocus);
    motion.addEventListener("change", configure);

    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", configure);
      container.removeEventListener("focusin", handleFocus);
      targets.forEach(target => delete target.dataset.rfRevealState);
    };
  }, [root]);
}
