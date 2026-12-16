import { WA_BOOK } from "@/lib/site";

export default function Nav() {
  return (
    <nav className="nav">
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
          <a href={WA_BOOK} target="_blank" rel="noopener">
            WhatsApp ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
