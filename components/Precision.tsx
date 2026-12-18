"use client";
import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const imageAspect = 1536 / 1024;
const focalX = 0.6;
const focalY = 0.4;

export default function Precision() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, (p) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--p", p.toFixed(4));

    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const mobile = viewportW <= 700;
    const frameW = viewportW * ((mobile ? 0.72 : 0.34) + (mobile ? 0.28 : 0.66) * p);
    const frameH = viewportH * (0.6 + 0.4 * p);
    const frameImageScale = Math.max(frameW / imageAspect, frameH);
    const viewportImageScale = Math.max(viewportW / imageAspect, viewportH);
    const zoom = 1.15 - 0.15 * p;
    const scale = (zoom * frameImageScale) / viewportImageScale;

    const frameObjectX = (frameW - imageAspect * frameImageScale) * focalX;
    const frameObjectY = (frameH - frameImageScale) * focalY;
    const frameOriginX = frameW / 2 + (frameObjectX - frameW / 2) * zoom;
    const frameOriginY = frameH / 2 + (frameObjectY - frameH / 2) * zoom;
    const frameScreenX = (viewportW - frameW) / 2 + frameOriginX;
    const frameScreenY = (viewportH - frameH) / 2 + frameOriginY;
    const viewportObjectX = (viewportW - imageAspect * viewportImageScale) * focalX;
    const viewportObjectY = (viewportH - viewportImageScale) * focalY;

    el.style.setProperty("--img-x", `${(frameScreenX - scale * viewportObjectX).toFixed(2)}px`);
    el.style.setProperty("--img-y", `${(frameScreenY - scale * viewportObjectY).toFixed(2)}px`);
    el.style.setProperty("--img-scale", scale.toFixed(4));
  });
  return (
    <section className="prec" id="precision" ref={ref} aria-labelledby="precision-heading">
      <div className="st">
        <div className="frame">
          <Image src="/img/microscope.webp" alt="Dr Rahul Reddy G at the operating microscope" fill sizes="(max-width: 1536px) 100vw, 1536px" />
        </div>
        <h2 className="word" id="precision-heading">Precision</h2>
        <div className="tagr cap">
          measured in
          <br />
          fractions of a millimetre
        </div>
        <div className="side">
          <div className="cap" style={{ color: "var(--gold2)" }}>6,000+ microsurgical ligations</div>
          <p>Fine surgery under the operating microscope, performed with his own hands.</p>
        </div>
      </div>
    </section>
  );
}
