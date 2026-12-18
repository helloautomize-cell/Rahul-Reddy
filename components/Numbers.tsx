"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion, useScrollProgress } from "@/hooks/useScrollProgress";
import { numbers } from "@/lib/data";

export default function Numbers() {
  const ref = useRef<HTMLElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useScrollProgress(ref, (p) => ref.current?.style.setProperty("--p", p.toFixed(4)));
  useEffect(() => {
    const setD = () => row.current?.style.setProperty("--d", `${Math.max(0, (row.current?.scrollWidth ?? 0) - window.innerWidth)}px`);
    setD();
    window.addEventListener("resize", setD);
    window.addEventListener("load", setD);
    document.fonts?.ready.then(setD);
    return () => { window.removeEventListener("resize", setD); window.removeEventListener("load", setD); };
  }, []);
  return (
    <section className="hz" id="numbers" ref={ref} aria-labelledby="numbers-heading">
      <div className="st">
        <div
          className="row"
          ref={row}
          {...(reducedMotion ? { role: "region", tabIndex: 0, "aria-label": "Procedure experience figures" } : {})}
        >
          <div className="intro">
            <div className="cap" style={{ color: "var(--bronze)" }}>By his own hands</div>
            <h2 id="numbers-heading">The work, <em>counted</em>.</h2>
            <p>Procedures he has performed himself. They describe experience, not a promise of any result.</p>
          </div>
          {numbers.map((x, i) => (
            <div className="it" key={x.title} style={i === numbers.length - 1 ? { paddingRight: "8vw" } : undefined}>
              <b>{x.n}{x.plus && <sup>+</sup>}</b>
              <div>
                <div className="cap">{x.kind}</div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bar"><i /></div>
        <div className="note">Figures as reported by Dr Rahul Reddy G, December 2026</div>
      </div>
    </section>
  );
}
