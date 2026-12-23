"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { useReducedMotion, useScrollProgress } from "@/hooks/useScrollProgress";
import { awards, awardTallies } from "@/lib/data";
import { Laurel } from "./Icons";

const N = awards.length;
const pad = (n: number) => String(n).padStart(2, "0");

export default function Honours() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  useScrollProgress(ref, (p) => {
    ref.current?.style.setProperty("--p", p.toFixed(4));
    const i = Math.min(N - 1, Math.max(0, Math.floor(p * N * 0.999)));
    setActive((cur) => (cur === i ? cur : i));
  });

  return (
    <section className="aw" id="recognition" ref={ref} aria-labelledby="recognition-heading">
      <div className="st">
        <div className="lead">
          <div className="cap">Awards &amp; Recognitions</div>
          <h2 className="awh" id="recognition-heading">
            <b>{N}</b>
            <span>
              honours
              <i>since 2010</i>
            </span>
          </h2>
          <p>From his training hospital to the National Fertility Awards, each honour shown with the body that gave it and the year.</p>
          <div className="tal">
            {awardTallies.map((t) => (
              <div key={t.label}>
                <b>{t.n}</b>
                <span>{t.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="deck">
          {awards.map((a, k) => {
            const d = k - active;
            const style: React.CSSProperties & Record<"--s", number> =
              reducedMotion
                ? { "--s": 0 }
                : d < 0
                  ? { transform: "translateY(-108%)", opacity: 0, zIndex: N - k, "--s": 0 }
                  : {
                      transform: `translateY(${Math.min(d, 2) * 16}px) scale(${1 - Math.min(d, 2) * 0.04})`,
                      opacity: d <= 2 ? 1 : 0,
                      zIndex: N - k,
                      "--s": Math.min(d, 2) * 0.3,
                    };
            return (
              <article className={`card${a.clinic ? " gold" : ""}`} key={k} style={style} aria-hidden={d !== 0}>
                <div className="tx">
                  <div>
                    <div className="ix">{pad(k + 1)} / {N}</div>
                    <h3>{a.title}</h3>
                    <div className="by">{a.body}</div>
                    <span className="kd">{a.tag}</span>
                  </div>
                  <div className={`yr${a.year.length > 7 ? " long" : ""}`}>{a.year}</div>
                </div>
                <div className="vi">
                  {a.photo ? (
                    <>
                      <Image className="bg" src={a.photo.src} alt="" fill sizes="40vw" />
                      <Image className="fg" src={a.photo.src} alt={a.title} width={a.photo.w} height={a.photo.h} sizes="(max-width: 980px) 80vw, 30vw" />
                    </>
                  ) : (
                    <>
                      <span className="ring" />
                      <span className="ring" />
                      <Laurel />
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <ul className="sr-only">
          {awards.map((a, k) => (
            <li key={`${a.title}-${k}`}>{`${a.year}: ${a.title}, ${a.body}, ${a.tag}`}</li>
          ))}
        </ul>

        <div className="dial" aria-hidden="true">
          <ol style={{ transform: `translateY(${-active * 44 - 22}px)` }}>
            {awards.map((a, k) => (
              <li key={k} className={k === active ? "on" : undefined}>{a.year}</li>
            ))}
          </ol>
        </div>

        <p className="fine">Award titles appear exactly as conferred. They recognise professional work and are not a comparison with other doctors. The certificate from the 2015 Worldwide Achievers awards reads Excellence in Andrology Services.</p>
        <div className="bar"><i /></div>
      </div>
    </section>
  );
}
