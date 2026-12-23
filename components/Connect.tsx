import Image from "next/image";
import { site, wa, WA_BOOK } from "@/lib/site";

const ways = [
  { cap: "Consultations", title: "See him in person", text: `Appointments at ${site.clinic}. WhatsApp or call ${site.phoneDisplay}.`, go: "Book on WhatsApp", href: WA_BOOK },
  { cap: "Speaking", title: "Invite him to speak", text: "Conference talks, medical education sessions and public health events.", go: "Invite on WhatsApp", href: wa("Hello, I would like to invite Dr Rahul Reddy to speak.") },
  { cap: "Call", title: "Speak to the clinic", text: `Call Androcare on ${site.phoneDisplay} to book or ask about a visit.`, go: "Call now", href: `tel:${site.phoneTel}` },
  { cap: "Media", title: "Press and interviews", text: "Expert comment and interviews on men's health and male fertility.", go: "Enquire on WhatsApp", href: wa("Hello, I have a media enquiry for Dr Rahul Reddy.") },
];

export default function Connect() {
  return (
    <section className="cn" id="connect" aria-labelledby="connect-heading">
      <div className="wrap">
        <div className="cap fd" style={{ color: "var(--gold)" }}>Connect</div>
        <h2 className="sr-only" id="connect-heading">Connect with Dr Rahul Reddy</h2>
        <a className="bigl fd" href={wa("Hello Dr Rahul Reddy,")} target="_blank" rel="noopener">
          Let&apos;s
          <br />
          talk <i>with Dr Rahul</i>
        </a>
        <Image className="cnimg" src="/img/hero-cutout.webp" alt="Dr Rahul Reddy G in surgical scrubs, arms folded" width={809} height={1080} sizes="(max-width: 860px) 80vw, 40vw" />
        <div className="ways">
          {ways.map((w) => (
            <a key={w.cap} href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="fd">
              <div className="cap">{w.cap}</div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <div className="go">{w.go} <span className="goc" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span></div>
            </a>
          ))}
        </div>
        <footer role="contentinfo">
          <div className="f1">
            <span className="logo"><i>dr.</i>Rahul Reddy</span>
            <span>{site.name} · {site.credentials} · {site.registration}</span>
          </div>
          <div className="f2">
            <span>Information about the doctor, not medical advice.</span>
            <span>© {new Date().getFullYear()} {site.name}</span>
            <a className="pw" href={site.poweredBy.href} target="_blank" rel="noopener">
              Powered by <b>{site.poweredBy.label}</b>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
