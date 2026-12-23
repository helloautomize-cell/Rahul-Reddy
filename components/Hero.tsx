"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/hooks/useScrollProgress";

export default function Hero() {
  const por = useRef<HTMLImageElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const front = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ticking = false;
    const run = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > window.innerHeight * 1.2) return;
      if (por.current) por.current.style.transform = `translateX(-50%) translateY(${y * -0.08}px) scale(${1 + (y / window.innerHeight) * 0.06})`;
      for (const el of [name.current, front.current]) {
        if (!el) continue;
        el.style.transform = `translateY(${y * 0.35}px)`;
        el.style.opacity = String(Math.max(0, 1 - y / window.innerHeight));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="hero" id="top">
      <div className="glow" />
      <h1 className="name" ref={name}>
        <span className="w1">
          <span className="dr">dr.</span>Rahul
        </span>{" "}
        <span>Reddy</span>
      </h1>
      <Image
        ref={por}
        className="por"
        src="/img/hero-cutout.webp"
        alt="Dr Rahul Reddy G in surgical scrubs with a stethoscope, arms folded"
        width={809}
        height={1080}
        priority
        sizes="(max-width: 860px) 80vw, 45vw"
      />
      <div className="front" ref={front} aria-hidden="true">
        <span>Rahul</span> <span>Reddy</span>
      </div>
      <div className="c1 cap">
        Consultant microsurgical andrologist
        <b>Two decades given to one subject: the health of men.</b>
      </div>
      <div className="c2 cap">
        Founder, Androcare · Hyderabad
        <b>MBBS · MS (Gen Surgery) · DNB · Fellowship in Andrology &amp; Men&apos;s Health</b>
      </div>
    </header>
  );
}
