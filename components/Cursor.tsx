"use client";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/hooks/useScrollProgress";

export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!el || !finePointer || prefersReducedMotion()) return;

    document.documentElement.classList.add("cursor-on");

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      el.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      el.classList.add("on");
    };
    const leave = () => el.classList.remove("on");

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);

    return () => {
      document.documentElement.classList.remove("cursor-on");
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div className="cursor-arrow" ref={ref} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 3L20 10.5L12 13L9 21L4.5 3Z" />
      </svg>
    </div>
  );
}
