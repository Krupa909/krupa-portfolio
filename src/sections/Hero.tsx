import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const c = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const i = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } } };

export default function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const el = stage.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  };
  const reset = () => { if (stage.current) stage.current.style.transform = ""; };

  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <motion.div variants={c} initial="hidden" animate="show">
          <motion.div variants={i} className="badge"><span className="dot" />Business Analyst Intern · SAPPhIRE IQ · Remote</motion.div>
          <motion.h1 variants={i} className="name"><span>KRUPA</span><span className="l2">MODASIYA</span></motion.h1>
          <motion.p variants={i} className="headline">Where Technology Meets Insight.</motion.p>
          <motion.p variants={i} className="lede">
            A B.Sc. IT (FinTech) student at Marwadi University exploring where finance, data analytics and technology meet — turning data into dashboards, and ideas into useful projects.
          </motion.p>
          <motion.div variants={i} className="cta">
            <a href="#projects" className="btn gold">Explore My Work <ArrowUpRight size={14} className="arr" /></a>
            <a href="#contact" className="btn">Let's Connect <ArrowUpRight size={14} className="arr" /></a>
          </motion.div>
          <motion.div variants={i} className="facts">
            <div><b>FinTech</b><small>& Data Analytics student</small></div>
            <div><b>4</b><small>Dashboards built</small></div>
            <div><b>4</b><small>Certificates</small></div>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} onMouseMove={move} onMouseLeave={reset} aria-hidden="true">
          <div ref={stage} className="orb-stage" style={{ transition: "transform .25s ease-out" }}>
            <div className="ring r3" /><div className="ring" /><div className="ring r2" />
            <div className="chart">{[40, 62, 48, 80, 66, 100].map((h, k) => <i key={k} style={{ height: `${h}%`, animationDelay: `${0.6 + k * 0.12}s` }} />)}</div>
            <div className="sphere" /><div className="sphere2" /><div className="sphere3" />
            <span className="chip" style={{ left: "-2%", top: "22%" }}>Power BI</span>
            <span className="chip" style={{ right: "0%", top: "58%", animationDelay: "-3s" }}>SQL</span>
            <span className="chip" style={{ left: "14%", bottom: "36%", animationDelay: "-5s" }}>FinTech</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
