import Reveal from "../components/Reveal";
import { timeline } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="sec alt">
      <div className="wrap">
        <Reveal><div className="eyebrow">04 — Experience & Activities</div><h2 className="h2">Learning by<br /><em>showing up.</em></h2></Reveal>
        <div className="tl">
          {timeline.map((t, k) => (
            <Reveal key={t.title} delay={k * 0.05} className="tl-row">
              <div className="tl-when">{t.when}</div>
              <div><h3>{t.title}</h3><p>{t.org}{t.meta ? ` · ${t.meta}` : ""}</p></div>
              <span className="pill">{t.kind}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
