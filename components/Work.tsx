"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { services, beyond, type Service } from "@/lib/data";
import { wa } from "@/lib/site";
import { prefersReducedMotion } from "@/hooks/useScrollProgress";
import { WhatsAppIcon } from "./Icons";

function Panel({ x }: { x: Service }) {
  return (
    <div className="pf">
      <div className="vis">
        <div className="vl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/${x.art}-lens.svg`} alt="" width={200} height={200} />
        </div>
        <div className="vw">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/art/${x.art}-diagram.svg`} alt={`Illustration: ${x.name}`} width={400} height={520} />
        </div>
      </div>
      <h3>{x.name}</h3>
      <p>{x.intro}</p>
      <ul>{x.items.map((l) => <li key={l}>{l}</li>)}</ul>
      <a className="wa" href={wa(`Hello, I would like to ask Dr Rahul Reddy about ${x.name.toLowerCase()}.`)} target="_blank" rel="noopener">
        <WhatsAppIcon />
        <span>Ask about this on WhatsApp</span>
      </a>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;

  const choose = (i: number, fromTap: boolean) => {
    setActive(i);
    // On phones the illustration opens right under the tapped item; bring it into view.
    if (fromTap && !isDesktop()) {
      requestAnimationFrame(() => btns.current[i]?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" }));
    }
  };

  return (
    <section className="wk" id="work" aria-labelledby="work-heading">
      <div className="wrap">
        <div className="cap fd">His work</div>
        <h2 className="big fd" id="work-heading" style={{ maxWidth: "18ch" }}>
          Five areas, <em>one specialist</em>, so nothing falls between departments.
        </h2>
        <div className="wkg">
          <div className="tabs" aria-label="Service areas">
            {services.map((x, i) => (
              <div key={x.name} className="tabi">
                <button
                  type="button"
                  id={`service-trigger-${i}`}
                  ref={(el) => { btns.current[i] = el; }}
                  aria-expanded={i === active}
                  aria-controls={`service-panel-${i} service-panel-desktop`}
                  className={i === active ? "on" : undefined}
                  onClick={() => choose(i, true)}
                  onPointerEnter={() => isDesktop() && window.matchMedia("(hover: hover)").matches && setActive(i)}
                >
                  <span className="n" aria-hidden="true">0{i + 1}</span>
                  <span className="t">{x.name}</span>
                  <span className="a" aria-hidden="true">{i === active ? "→" : "+"}</span>
                </button>
                <div
                  id={`service-panel-${i}`}
                  className="panel panel-m"
                  role="region"
                  aria-labelledby={`service-trigger-${i}`}
                  hidden={i !== active}
                >
                  <Panel x={x} key={x.art} />
                </div>
              </div>
            ))}
          </div>
          <div
            id="service-panel-desktop"
            className="panel panel-d"
            role="region"
            aria-labelledby={`service-trigger-${active}`}
          >
            <Panel x={services[active]} key={services[active].art} />
          </div>
        </div>

        <div className="bys">
          <figure className="spk fd">
            <Image src="/img/speaking.webp" alt="Dr Rahul Reddy G speaking at a podium" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </figure>
          <div className="by3">
            {beyond.map((b) => (
              <div className="fd" key={b.label}>
                <b>{b.label}</b>
                <h4>{b.title}</h4>
                <p>{b.text}</p>
                {b.tags && <div className="soc">{b.tags.map((t) => <span key={t}>{t}</span>)}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
