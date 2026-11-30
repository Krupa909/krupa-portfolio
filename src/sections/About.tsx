import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section id="about" className="sec alt">
      <div className="wrap">
        <Reveal><div className="eyebrow">01 — About</div><h2 className="h2">Curious by nature,<br /><em>building with purpose.</em></h2></Reveal>
        <div className="about">
          <Reveal>
            <p className="quote">Exploring the space where finance, data and technology meet.</p>
            <div className="mini">
              <div><span>Studying</span><span>B.Sc. IT (FinTech)</span></div>
              <div><span>University</span><span>Marwadi University</span></div>
              <div><span>Based in</span><span>Rajkot, Gujarat</span></div>
              <div><span>Focus</span><span>Data Analytics · FinTech</span></div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p>I'm Krupa, a B.Sc. IT (FinTech) student at Marwadi University, building my foundation in data analytics, finance and technology. I'm drawn to the way these fields connect — how numbers become decisions, and how a thoughtful interface can make complex information easy to act on.</p>
            <p>Most of my learning happens by building. I've created interactive dashboards in Power BI and Tableau on sales, student performance, stock market and Formula 1 data, and developed AUREX, a car discovery and price estimation platform for the Indian market.</p>
            <p>Alongside my degree I've completed courses in Power BI, data analytics and Tableau, attended a Techkriti (IIT Kanpur) workshop, and volunteered with the National Service Scheme and an international conference. I'm now gaining practical exposure as a Business Analyst Intern, and I'm open to opportunities that help me grow in data analytics and FinTech.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
