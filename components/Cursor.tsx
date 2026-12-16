"use client";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/hooks/useScrollProgress";

/** Small gold cursor that grows over links. Hidden on touch screens by CSS. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover)").matches) return;
    let mx = -99, my = -99, cx = -99, cy = -99, raf = 0;
    const move = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      const t = e.target as Element | null;
      ref.current?.classList.toggle("big", !!t?.closest?.("a,button"));
    };
    const loop = () => {
      cx += (mx - cx) * 0.25; cy += (my - cy) * 0.25;
      if (ref.current) ref.current.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    loop();
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return <div className="cursor" ref={ref} aria-hidden="true" />;
}
