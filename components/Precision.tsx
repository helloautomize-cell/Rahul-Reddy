"use client";
import Image from "next/image";
import { useRef } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function Precision() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, (p) => ref.current?.style.setProperty("--p", p.toFixed(4)));
  return (
    <section className="prec" id="precision" ref={ref}>
      <div className="st">
        <div className="frame">
          <Image src="/img/microscope.webp" alt="Dr Rahul Reddy G at the operating microscope" fill sizes="100vw" />
        </div>
        <div className="word">Precision</div>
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
