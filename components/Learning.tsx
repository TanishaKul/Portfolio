const LEARNING_ITEMS = [
  { id: "01", text: "Linux security & system hardening" },
  { id: "02", text: "Network security & packet analysis" },
  { id: "03", text: "Vulnerability assessment & OWASP fundamentals" },
  { id: "04", text: "Python security automation" },
  { id: "05", text: "Reconnaissance, scanning & defensive labs" },
];

export default function Learning() {
  return (
    <section id="learning" className="section-wrapper">
      <div className="section-label">04 / CURRENTLY LEARNING</div>

      <div className="learning-box">
        <div>
          <p className="eyebrow">CURRENT FOCUS</p>
          <h2>
            Turning security
            <br />
            knowledge into <span>practice.</span>
          </h2>
          <p className="learning-copy">
            Building practical experience through isolated labs, CTF-style
            challenges and defensive security projects.
          </p>
        </div>

        <ul>
          {LEARNING_ITEMS.map((item) => (
            <li key={item.id}>
              <b>{item.id}</b> {item.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="cert-card">
        <p className="project-type">CERTIFICATION · 2026</p>
        <h3>Complete Cybersecurity Course — Online Certification</h3>
        <p>
          Covered network security, threat and vulnerability management,
          cryptography, endpoint and system hardening, and security operations
          fundamentals.
        </p>
      </div>
    </section>
  );
}
