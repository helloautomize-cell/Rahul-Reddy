import Image from "next/image";

const chapters = [
  { n: "I", title: "The question", text: "Many men wait years before speaking to anyone about fertility or sexual health, unsure which doctor to see. He built his working life around closing that gap." },
  { n: "II", title: "The training", text: "Medicine in Gulbarga, surgery in Chidambaram, DNB training at Apollo Hyderabad, then a fellowship in andrology in Bangalore. Each step narrowed the focus." },
  { n: "III", title: "The practice", text: "In 2014 he founded Androcare in Jubilee Hills. He still sees each patient and performs each procedure himself, in English or Telugu." },
];

export default function Story() {
  return (
    <section className="ivory" id="story">
      <div className="wrap">
        <div className="cap fd">His story</div>
        <p className="big fd">
          A surgeon who chose <em>one subject</em>{" "}
          <span className="pill"><Image src="/img/hands.webp" alt="" width={1600} height={900} sizes="120px" style={{ objectPosition: "50% 45%" }} /></span>{" "}
          and gave it twenty years: the health of men, <em>and the families</em>{" "}
          <span className="pill"><Image src="/img/consult.webp" alt="" width={1536} height={1024} sizes="120px" style={{ objectPosition: "60% 30%" }} /></span>{" "}
          they hope to build.
        </p>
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
