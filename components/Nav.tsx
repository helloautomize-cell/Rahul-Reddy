import { WA_BOOK, site } from "@/lib/site";

export default function Nav() {
  return (
    <nav className="nav" aria-label="Primary">
      <div className="wrap">
        <div className="nl cap">
          <a href="#story">Story</a>
          <a href="#recognition">Recognition</a>
          <a href="#journey">Journey</a>
          <a href="#work">Work</a>
        </div>
        <a className="logo" href="#top" aria-label="Dr Rahul Reddy, home">
          <i>dr.</i>Rahul Reddy
        </a>
        <div className="nr cap">
          <a className="nr-call" href={`tel:${site.phoneTel}`}>Call</a>
          <a className="nr-wa" href={WA_BOOK} target="_blank" rel="noopener">
            WhatsApp <span className="goc" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" /></svg></span>
          </a>
        </div>
      </div>
    </nav>
  );
}
