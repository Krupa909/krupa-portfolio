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
                <div className="tagline">Car Discovery · Live Platform</div>
                <h3>AUREX</h3>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic" }}>India Car Price & Quality Estimator</p>
              </div>
              <img className="rupeesense-photo" src="/aurex-preview.png" alt="AUREX car discovery platform preview" />
              <a className="lnk" href={LINKS.aurex} target="_blank" rel="noopener noreferrer">Explore AUREX <ArrowUpRight size={14} /></a>
            </div>
            <ul className="facts-list">
              {["Verified car specifications", "Pricing insights", "Variant comparisons", "Budget-based recommendations"].map((f, k) => <li key={f}><b>0{k + 1}</b>{f}</li>)}
            </ul>
          </Reveal>

          <Reveal className="pc feature rupeesense">
            <div className="art" />
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 24 }}>
              <div>
                <div className="tagline">Financial Literacy · Education Platform</div>
                <h3>RupeeSense</h3>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontStyle: "italic" }}>Clearer money decisions, for everyday India.</p>
              </div>
              <img className="rupeesense-photo" src="/rupeesense-preview.png" alt="RupeeSense financial literacy platform preview" />
              <a className="lnk" href={LINKS.rupeeSense} target="_blank" rel="noopener noreferrer">Explore RupeeSense <ArrowUpRight size={14} /></a>
            </div>
            <ul className="facts-list">
              {["Personal finance, banking, tax, insurance & investing", "Student-focused learning and guidance", "Quizzes, glossary and practical learning resources", "Scam awareness and financial safety guides"].map((f, k) => <li key={f}><b>0{k + 1}</b>{f}</li>)}
            </ul>
          </Reveal>

          {dashboards.map((d, k) => (
            <Reveal key={d.n} delay={k * 0.07} className="pc d">
              <span className="num">{d.n}</span>
              <div className="art" style={{ left: k % 2 ? -40 : "auto", right: k % 2 ? "auto" : -40, bottom: -50, width: 170, height: 170, borderRadius: k % 2 ? "50%" : 0, background: k % 2 ? "radial-gradient(circle at 30% 30%, rgba(255,247,137,.7), transparent 70%)" : "linear-gradient(135deg, rgba(95,158,244,.22), transparent 70%)", opacity: 0.8 }} />
              <div>
                <div className="tagline">Dashboard · {d.tool}</div>
                <h3>{d.title}</h3>
                <p>{d.note}</p>
                {d.n === "01" && (
                  <svg className="sales-animation" viewBox="0 0 180 64" aria-hidden="true" focusable="false">
                    {[20, 28, 25, 40, 48, 58].map((height, index) => <rect key={index} className="sales-bar" x={10 + index * 26} y={59 - height} width="15" height={height} rx="2" style={{ animationDelay: `${index * 0.12}s` }} />)}
                    <path className="sales-trend" d="M5 45C20 42 27 33 43 32S64 38 77 27 99 24 111 18 139 15 159 6" />
                  </svg>
                )}
                {d.n === "02" && (
                  <svg className="sales-animation" viewBox="0 0 180 64" aria-hidden="true" focusable="false">
                    {[{ y: 12, width: 68 }, { y: 32, width: 92 }, { y: 52, width: 78 }].map(({ y, width }, index) => (
                      <g key={y}>
                        <circle className="student-avatar" cx="10" cy={y - 2} r="4" />
                        <path className="student-avatar" d={`M3 ${y + 7}c.5-4 3-6 7-6s6.5 2 7 6`} />
                        <rect className="student-track" x="27" y={y - 5} width="112" height="8" rx="4" />
                        <rect className="student-bar" x="27" y={y - 5} width={width} height="8" rx="4" style={{ animationDelay: `${index * 0.2}s` }} />
                      </g>
                    ))}
                    <path className="student-trend" d="m148 49 8-8 6 3 10-14" />
                  </svg>
                )}
                {d.n === "03" && (
                  <svg className="sales-animation" viewBox="0 0 180 64" aria-hidden="true" focusable="false">
                    {[{ x: 15, y: 35, h: 14, rise: false }, { x: 37, y: 27, h: 17, rise: true }, { x: 59, y: 31, h: 12, rise: false }, { x: 81, y: 19, h: 20, rise: true }, { x: 103, y: 23, h: 13, rise: false }, { x: 125, y: 13, h: 18, rise: true }, { x: 147, y: 8, h: 16, rise: true }].map(({ x, y, h, rise }, index) => (
                      <g key={x} className={`stock-candle ${rise ? "up" : "down"}`} style={{ animationDelay: `${index * 0.1}s` }}>
                        <path d={`M${x + 6} ${y - 7}V${y + h + 7}`} />
                        <rect x={x} y={y} width="12" height={h} rx="1.5" />
                      </g>
                    ))}
                    <path className="stock-trend" d="m8 49 24-7 22 4 22-13 22 6 22-16 22-7 22-9" />
                  </svg>
                )}
                {d.n === "04" && (
                  <svg className="sales-animation f1-animation" viewBox="0 0 180 64" aria-hidden="true" focusable="false">
                    <path className="f1-track" d="M34 16h81q17 0 17 13t14 13h5q13 0 13 8t-13 8H60q-12 0-12-9t13-14h6q11 0 11-8t-11-7H44q-10 0-10-4Z" />
                    <path className="f1-track-line" d="M34 16h81q17 0 17 13t14 13h5q13 0 13 8t-13 8H60q-12 0-12-9t13-14h6q11 0 11-8t-11-7H44q-10 0-10-4Z" />
                    <path className="f1-start" d="M48 6v15m0-15h9v8h-9m4.5-8v8m-4.5-4h9" />
                    <g className="f1-car" transform="scale(1.3)">
                      <path className="f1-speed" d="M-20-3h7m-9 3h8m-6 3h6" />
                      <rect className="f1-wheel" x="-8" y="-7" width="4" height="3.5" rx="1" />
                      <rect className="f1-wheel" x="3" y="-7" width="4" height="3.5" rx="1" />
                      <rect className="f1-wheel" x="-8" y="3.5" width="4" height="3.5" rx="1" />
                      <rect className="f1-wheel" x="3" y="3.5" width="4" height="3.5" rx="1" />
                      <path className="f1-car-body" d="M-12-3h4l2-3h7l2 3h7v6h-7l-2 3h-7l-2-3h-4z" />
                      <path className="f1-wing" d="M8-5h5v2H8m0 6h5v2H8m-20-6h3v6h-3" />
                      <path className="f1-cockpit" d="M-2-2h3l1.5 2L1 2h-3L-3.5 0z" />
                      <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" path="M34 16h81q17 0 17 13t14 13h5q13 0 13 8t-13 8H60q-12 0-12-9t13-14h6q11 0 11-8t-11-7H44q-10 0-10-4Z" />
                    </g>
                  </svg>
                )}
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
