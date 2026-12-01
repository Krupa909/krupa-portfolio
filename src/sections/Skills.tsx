import { useState } from "react";
import { BarChart3, Code2, Landmark, Wrench, ChevronDown } from "lucide-react";
import Reveal from "../components/Reveal";
import { skills } from "../data";

const skillIcons = [BarChart3, Code2, Landmark, Wrench];

export default function Skills() {
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  return (
    <section id="skills" className="sec paper">
      <div className="wrap">
        <Reveal><div className="eyebrow">02 — Skills & Expertise</div><h2 className="h2">The toolkit<br /><em>I'm sharpening.</em></h2></Reveal>
        <div className="skills">
          {skills.map((s, k) => {
            const Icon = skillIcons[k];
            return (
              <Reveal key={s.title} delay={k * 0.06} className={`skill ${openCategory === k ? "open" : ""}`}>
                <button className="skill-card-trigger" type="button" aria-expanded={openCategory === k} aria-controls={`skill-slips-${k}`} aria-label={`${openCategory === k ? "Close" : "Explore"} ${s.title} skills`} onClick={() => setOpenCategory(openCategory === k ? null : k)}>
                  <span className="skill-card-copy">
                    <span className="skill-card-index">CAPABILITY / 0{k + 1}</span>
                    <span className="skill-card-title">{s.title}</span>
                    <span className="skill-card-hint">{openCategory === k ? "Close details" : "Explore skills"}<ChevronDown size={14} /></span>
                  </span>
                  <span className="skill-icon"><span>0{k + 1}</span><Icon size={25} strokeWidth={1.6} /></span>
                </button>
                <div className="skill-slips" id={`skill-slips-${k}`} aria-hidden={openCategory !== k}>
                  <div className="tags">{s.items.map((t, index) => <span className="tag" key={t} style={{ animationDelay: `${index * 70}ms` }}>{t}</span>)}</div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
