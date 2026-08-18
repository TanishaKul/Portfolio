import Terminal from "./Terminal";

export default function Hero() {
  return (
    <section id="home" className="hero-wrapper">
      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> CYBERSECURITY · LINUX · NETWORKING
          </p>
          <h1>
            Hi, I&apos;m <span>Tanisha Kulshrestha.</span>
            <br />
            I build &amp; secure
            <br />
            systems.
          </h1>
          <p className="hero-text">
            A B.Tech Computer Science &amp; Engineering student focused on
            cybersecurity, Linux, networking, system hardening and security
            automation.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#projects">
              View my work <span>↗</span>
            </a>
            <a className="btn secondary" href="#contact">
              Let&apos;s connect
            </a>
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  );
}
