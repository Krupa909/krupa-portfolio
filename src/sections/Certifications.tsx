import Reveal from "../components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { certs } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="sec paper">
      <div className="wrap">
        <Reveal><div className="eyebrow">05 — Certifications</div><h2 className="h2">Credentials,<br /><em>earned along the way.</em></h2></Reveal>
        <div className="certs">
          {certs.map((c, k) => (
            <Reveal key={c.title} delay={k * 0.07} className="cert">
              <div>
                <div className="seal">{k + 1}</div>
                <h3>{c.title}</h3>
                <p>{c.org}</p>
              </div>
              <div>
                <div className="pill" style={{ width: "fit-content", marginBottom: 16 }}>{c.kind}</div><br />
                <a className="lnk" href={c.href} target="_blank" rel="noopener noreferrer">View Certificate <ArrowUpRight size={14} /></a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
