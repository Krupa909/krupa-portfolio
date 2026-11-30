import Reveal from "../components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { dashboards, LINKS } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <Reveal><div className="eyebrow">03 — Featured Projects</div><h2 className="h2">Selected work,<br /><em>built to be explored.</em></h2></Reveal>
        <div className="bento">
          <Reveal className="pc feature">
            <div className="art" />
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 24 }}>
              <div>
                <div className="tagline">Web Development · Live</div>
                <h3>AUREX</h3>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic" }}>India Car Price & Quality Estimator</p>
              </div>
              <div className="rows">
                <div><strong>The problem</strong>Researching and buying a car involves scattered information — specs, prices and variants are hard to weigh up.</div>
                <div><strong>My contribution</strong>Developed the platform and designed an interactive, premium user experience to simplify car research and purchasing decisions.</div>
                <div><strong>Built with</strong>Web development · Interactive UI design</div>
              </div>
              <a className="lnk" href={LINKS.aurex} target="_blank" rel="noopener noreferrer">View Live <ArrowUpRight size={14} /></a>
            </div>
            <ul className="facts-list">
              {["Verified car specifications", "Pricing insights", "Variant comparisons", "Budget-based recommendations"].map((f, k) => <li key={f}><b>0{k + 1}</b>{f}</li>)}
            </ul>
          </Reveal>

          {dashboards.map((d, k) => (
            <Reveal key={d.n} delay={k * 0.07} className="pc d">
              <span className="num">{d.n}</span>
              <div className="art" style={{ left: k % 2 ? -40 : "auto", right: k % 2 ? "auto" : -40, bottom: -50, width: 170, height: 170, borderRadius: k % 2 ? "50%" : 0, background: k % 2 ? "radial-gradient(circle at 30% 30%, rgba(35,59,98,.7), transparent 70%)" : "linear-gradient(135deg, rgba(198,161,91,.22), transparent 70%)", opacity: 0.8 }} />
              <div>
                <div className="tagline">Dashboard · {d.tool}</div>
                <h3>{d.title}</h3>
                <p>{d.note}</p>
                <div className="rows" style={{ marginTop: 14 }}><div><strong>My contribution</strong>Designed and built the dashboard in {d.tool}.</div></div>
              </div>
              <a className="lnk" style={{ marginTop: 24 }} href={d.href} target="_blank" rel="noopener noreferrer">View Dashboard <ArrowUpRight size={14} /></a>
            </Reveal>
          ))}

          <Reveal className="pc wide">
            {[
              ["Bookora", "A world of books", "A book discovery and reading platform concept designed to help readers discover stories and find their next read."],
              ["Interview Preparation Tracker", "Tracker project", "A practical project idea in progress to help organise interview preparation."],
              ["Health Care Tracker", "Tracker project", "A practical project idea in progress for keeping health information organised."],
            ].map(([t, s, p]) => (
              <div className="soon" key={t}>
                <div className="tagline">In progress · {s}</div>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal className="note" ><p style={{ marginTop: 22 }} className="note">More of my work lives on <a className="lnk" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={12} /></a></p></Reveal>
      </div>
    </section>
  );
}
