import Image from "next/image";
import { questions } from "@/lib/data";
import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function Questions() {
  return (
    <section className="ask" id="ask" aria-labelledby="ask-heading">
      <div className="wrap">
        <div className="hd">
          <div>
            <div className="cap fd" style={{ color: "var(--gold)" }}>Questions men ask him</div>
            <h2 className="fd" id="ask-heading" style={{ marginTop: 18 }}>The hardest part is <em>the first question</em>.</h2>
          </div>
          <p className="fd">Many men wait years before asking. These are the questions he hears most often before a first visit. You can send yours privately on WhatsApp.</p>
        </div>
        <figure className="askimg fd">
          <Image src="/img/consult.webp" alt="Dr Rahul Reddy G in conversation with a patient" fill sizes="100vw" />
        </figure>
        <div className="qs">
          {questions.map((x, i) => (
            <div className="q fd" key={x.q}>
              <div className="qn">Question {i + 1}</div>
              <h3>{x.q}</h3>
              <p>{x.a}</p>
              <a href={wa(`Hello, ${x.q}`)} target="_blank" rel="noopener">
                <WhatsAppIcon />
                Ask this on WhatsApp
              </a>
            </div>
          ))}
        </div>
        <div className="askcta fd">
          <div className="who">
            <Image src="/img/avatar.webp" alt="Dr Rahul Reddy G" width={72} height={72} />
            <div>
              <b>Write to the clinic privately.</b>
              <span>Messages are answered by the Androcare team. In an emergency, call 108 or 112.</span>
            </div>
          </div>
          <a className="wab" href={wa("Hello, I would like to ask Dr Rahul Reddy a question.")} target="_blank" rel="noopener">
            <WhatsAppIcon size={20} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
