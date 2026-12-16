"use client";
import { RefObject, useEffect, useRef } from "react";

/**
 * Calls `onProgress(p)` on every animation frame while the page scrolls,
 * where p (0..1) is how far a tall "pinned" section has been scrolled through.
 * Updates are written straight to the DOM by the caller, so React does not re-render each frame.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onProgress: (p: number) => void) {
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ticking = false;
    const run = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const h = el.offsetHeight - window.innerHeight;
      cb.current(Math.min(1, Math.max(0, -r.top / (h || 1))));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
