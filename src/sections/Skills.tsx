import Reveal from "../components/Reveal";
import { skills } from "../data";

export default function Skills() {
  return (
    <section id="skills" className="sec paper">
      <div className="wrap">
        <Reveal><div className="eyebrow">02 — Skills & Expertise</div><h2 className="h2">The toolkit<br /><em>I'm sharpening.</em></h2></Reveal>
        <div className="skills">
          {skills.map((s, k) => (
            <Reveal key={s.title} delay={k * 0.06} className={`skill`}>
              <span className="no">0{k + 1}</span>
              <h3>{s.title}</h3>
              <div className="tags">{s.items.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
