import { useState } from "react";
import Reveal from "../components/Reveal";
import { ArrowUpRight } from "lucide-react";
import { LINKS } from "../data";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${LINKS.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <>
      <section id="contact" className="sec alt">
        <div className="wrap">
          <Reveal><div className="eyebrow">07 — Contact</div><h2 className="h2">Let's build<br /><em>something thoughtful.</em></h2></Reveal>
          <div className="contact">
            <Reveal>
              <p className="dim" style={{ lineHeight: 1.8, marginBottom: 28, maxWidth: 440 }}>I'm open to learning, collaboration and opportunities that help me grow in data analytics and FinTech.</p>
              <a className="big-mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              <div className="clist">
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><span>Connect <ArrowUpRight size={13} style={{ display: "inline" }} /></span></a>
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>Krupa909 <ArrowUpRight size={13} style={{ display: "inline" }} /></span></a>
                <a href={LINKS.phoneHref}><span>Phone</span><span>{LINKS.phone}</span></a>
                <div><span>Location</span><span>Rajkot, Gujarat</span></div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <form onSubmit={submit}>
                <label>Your name<input name="name" required autoComplete="name" /></label>
                <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
                <label>Message<textarea name="message" rows={4} required /></label>
                <button className="btn gold" type="submit" style={{ width: "fit-content" }}>Send Message <ArrowUpRight size={14} className="arr" /></button>
                <p className="note" role="status">{sent ? "Your email app should open with the message ready to send." : "This opens your email app with the message prefilled."}</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
      <footer className="ft">
        <div className="wrap">
          <div className="ft-big">Krupa Modasiya</div>
          <div className="ft-row">
            <span>© 2026 Krupa Modasiya</span>
            <span>FinTech · Data Analytics · Technology</span>
            <span><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="#home">Back to top ↑</a></span>
          </div>
        </div>
      </footer>
    </>
  );
}
