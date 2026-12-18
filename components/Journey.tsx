"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion, useScrollProgress } from "@/hooks/useScrollProgress";
import { cities, route, stops, type CityKey } from "@/lib/data";

/* Project longitude / latitude onto a 520 × 620 drawing. */
const P = (k: CityKey): [number, number] => [((cities[k].lon - 75) / 9) * 520, ((19.5 - cities[k].lat) / 9) * 620];
const pts = route.map(P);
const bends = [0.25, -0.22, 0.3, -0.3];
const curve = (a: [number, number], b: [number, number], bend: number) => {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
  return `M${a[0]},${a[1]} Q${mx - dy * bend},${my + dx * bend} ${b[0]},${b[1]}`;
};
const legs = bends.map((bd, i) => curve(pts[i], pts[i + 1], bd));
const labelAt: Record<CityKey, [number, number, "start" | "end"]> = { g: [-14, -18, "end"], c: [16, 6, "start"], h: [16, -14, "start"], b: [-16, 6, "end"] };
const gridX = Array.from({ length: 9 }, (_, i) => i * 65);
const gridY = Array.from({ length: 11 }, (_, i) => i * 62);

export default function Journey() {
  const ref = useRef<HTMLElement>(null);
  const segRefs = useRef<(SVGPathElement | null)[]>([]);
  const dot = useRef<SVGCircleElement>(null);
  const lens = useRef<number[]>([]);
  const [si, setSi] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    lens.current = segRefs.current.map((s) => s?.getTotalLength() ?? 0);
    segRefs.current.forEach((s, i) => {
      if (!s) return;
      s.style.strokeDasharray = String(lens.current[i]);
      s.style.strokeDashoffset = String(lens.current[i]);
    });
  }, []);

  useScrollProgress(ref, (p) => {
    const L = lens.current;
    if (!L.length) return;
    if (reducedMotion) {
      segRefs.current.forEach((s) => s && (s.style.strokeDashoffset = "0"));
      const last = segRefs.current[segRefs.current.length - 1];
      if (last && dot.current) {
        const pt = last.getPointAtLength(L[L.length - 1]);
        dot.current.setAttribute("cx", String(pt.x));
        dot.current.setAttribute("cy", String(pt.y));
      }
      return;
    }
    const f = p * (stops.length - 1) * 1.08;
    const next = Math.min(stops.length - 1, Math.floor(f + 0.5));
    setSi((c) => (c === next ? c : next));
    const k0 = Math.min(stops.length - 1, Math.floor(f));
    const k1 = Math.min(stops.length - 1, k0 + 1);
    const r = stops[k0].leg + (stops[k1].leg - stops[k0].leg) * Math.min(1, f - k0);
    segRefs.current.forEach((s, i) => s && (s.style.strokeDashoffset = String(L[i] * (1 - Math.min(1, Math.max(0, r - i))))));
    const li = Math.min(3, Math.floor(r));
    const seg = segRefs.current[li];
    if (seg && dot.current) {
      const pt = seg.getPointAtLength(L[li] * Math.min(1, r - li));
      dot.current.setAttribute("cx", String(pt.x));
      dot.current.setAttribute("cy", String(pt.y));
    }
  });

  const s = stops[si];
  const seen = new Set(stops.slice(0, si + 1).map((x) => x.city));

  return (
    <section className="jm" id="journey" ref={ref} aria-labelledby="journey-heading">
      <div className="st">
        <div className="jtx">
          <div className="cap">Journey</div>
          <h2 id="journey-heading">From Gulbarga <em>to Jubilee Hills</em>.</h2>
          {reducedMotion ? (
            <ol className="stop-static">
              {stops.map((stop) => (
                <li key={`${stop.year}-${stop.title}`}>
                  <b>{stop.year}</b>
                  <h3>{stop.title}</h3>
                  <div className="pl">{stop.place}</div>
                  <p>{stop.text}</p>
                </li>
              ))}
            </ol>
          ) : (
            <>
              <div className="stop">
                <div className="y" key={`y${si}`} aria-label={s.year}>
                  {[...s.year].map((c, j) => (
                    <span key={j} style={{ animationDelay: `${j * 45}ms` }}>{c}</span>
                  ))}
                </div>
                <div className="sw" key={`t${si}`}>
                  <h3>{s.title}</h3>
                  <div className="pl">{s.place}</div>
                  <p>{s.text}</p>
                </div>
                <div className="pips" aria-hidden="true">
                  {stops.map((_, k) => <i key={k} className={k === si ? "on" : undefined} />)}
                </div>
              </div>
              <ol className="sr-only">
                {stops.map((stop) => (
                  <li key={`${stop.year}-${stop.title}`}>{`${stop.year}: ${stop.title}, ${stop.place}. ${stop.text}`}</li>
                ))}
              </ol>
            </>
          )}
        </div>
        <div className="map">
          <svg viewBox="-60 -20 640 680" role="img" aria-label="Route of his training across South India">
            <title>Route of his training across South India</title>
            <g className="grid">
              {gridX.map((x) => <line key={`x${x}`} x1={x} y1={0} x2={x} y2={620} />)}
              {gridY.map((y) => <line key={`y${y}`} x1={0} y1={y} x2={520} y2={y} />)}
            </g>
            <path className="ghost" d={legs.join(" ")} />
            <g>
              {legs.map((d, i) => <path key={i} className="seg" d={d} ref={(el) => { segRefs.current[i] = el; }} />)}
            </g>
            <g>
              {(Object.keys(cities) as CityKey[]).map((k) => {
                const [x, y] = P(k), l = labelAt[k];
                return (
                  <g key={k} className={`city${seen.has(k) ? " on" : ""}${k === s.city ? " cur" : ""}`}>
                    <circle className="halo" cx={x} cy={y} r={8} />
                    <circle className="c" cx={x} cy={y} r={7} />
                    <text x={x + l[0]} y={y + l[1]} textAnchor={l[2]}>{cities[k].name}</text>
                    <text className="s" x={x + l[0]} y={y + l[1] + 20} textAnchor={l[2]}>{cities[k].role}</text>
                  </g>
                );
              })}
            </g>
            <circle ref={dot} className="dot" r={6} cx={pts[0][0]} cy={pts[0][1]} />
          </svg>
          <div className="note">Places shown at their real relative positions</div>
        </div>
      </div>
    </section>
  );
}
