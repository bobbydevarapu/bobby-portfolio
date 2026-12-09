import Lenis from "lenis";
import { useEffect } from "react";

// Set only in the browser, inside an effect; stays null on the server.
let lenis: Lenis | null = null;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const instance = new Lenis({ lerp: 0.1, autoRaf: true });
    lenis = instance;
    return () => {
      instance.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToId(id: string) {
  const target = id === "home" ? document.body : document.getElementById(id);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(id === "home" ? 0 : target, { duration: 1.2 });
  } else if (id === "home") {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
}

export function setScrollLocked(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop();
    else lenis.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/** Adds .is-in to every [data-reveal] element once it scrolls into view. */
export function useRevealObserver() {
  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}
