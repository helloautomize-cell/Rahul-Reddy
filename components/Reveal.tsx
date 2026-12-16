"use client";
import { useEffect } from "react";

/** Fades in every element with the class "fd" as it scrolls into view. */
export default function Reveal() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".fd").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
