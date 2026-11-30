import Reveal from "../components/Reveal";

export default function Education() {
  return (
    <section id="education" className="sec">
      <div className="wrap">
        <Reveal><div className="eyebrow">06 — Education</div><h2 className="h2">Where it<br /><em>started.</em></h2></Reveal>
        <div className="edu">
          <Reveal className="edu-main">
            <small>Jul 2024 — Present · Rajkot</small>
            <h3>B.Sc. IT (FinTech)</h3>
            <p style={{ color: "var(--silver)" }}>Marwadi University</p>
            <div className="cg"><div><b>7.66</b><small>CGPA · 2025–26</small></div><div><b>6</b><small>Current semester</small></div></div>
          </Reveal>
          <div className="edu-side">
            <Reveal><b>76.14%</b><h4>12th Standard</h4><p>K.G. Dholakiya · Rajkot</p></Reveal>
            <Reveal delay={0.08}><b>84.83%</b><h4>10th Standard</h4><p>Mahatma Gandhi Educational Campus (MGEC) · Rajkot</p></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
