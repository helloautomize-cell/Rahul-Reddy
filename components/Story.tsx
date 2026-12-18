import Image from "next/image";
import { chapters } from "@/lib/data";

export default function Story() {
  return (
    <section className="ivory" id="story" aria-labelledby="story-heading">
      <div className="wrap">
        <div className="cap fd">His story</div>
        <h2 className="big fd" id="story-heading">
          A surgeon who chose <em>one subject</em>{" "}
          <span className="pill"><Image src="/img/hands.webp" alt="" width={1600} height={900} sizes="120px" style={{ objectPosition: "50% 45%" }} /></span>{" "}
          and gave it twenty years: the health of men, <em>and the families</em>{" "}
          <span className="pill"><Image src="/img/consult.webp" alt="" width={1536} height={1024} sizes="120px" style={{ objectPosition: "60% 30%" }} /></span>{" "}
          they hope to build.
        </h2>
        <div className="split">
          <figure className="pf2 fd">
            <Image src="/img/profile.webp" alt="Dr Rahul Reddy G in profile, looking towards the window light" fill sizes="(max-width: 860px) 100vw, 40vw" />
            <figcaption>Dr Rahul Reddy G, Hyderabad</figcaption>
          </figure>
          <div className="chs">
            {chapters.map((c) => (
              <div className="fd" key={c.n}>
                <div className="n">{c.n}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
