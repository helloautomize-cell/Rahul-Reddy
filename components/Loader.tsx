"use client";
import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/hooks/useScrollProgress";

export default function Loader() {
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) return setOut(true);
    const hide = () => setTimeout(() => setOut(true), 900);
    if (document.readyState === "complete") hide();
    else window.addEventListener("load", hide, { once: true });
    const failsafe = setTimeout(() => setOut(true), 2600);
    return () => clearTimeout(failsafe);
  }, []);
  return (
    <div className={`loader${out ? " out" : ""}`} aria-hidden="true">
      <div className="logo">
        <i>dr.</i>Rahul Reddy
      </div>
    </div>
  );
}
