interface Project {
  number: string;
  type: string;
  title: string;
  description: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    number: "01",
    type: "PYTHON · BASH · LINUX",
    title: "Linux Security Audit Tool",
    description:
      "A command-line tool that audits a Linux host against common hardening checks and reports findings by severity.",
    tags: ["Python", "Bash", "Linux", "Hardening"],
  },
  {
    number: "02",
    type: "NMAP · WIRESHARK · NETWORKING",
    title: "Home Network Scanner & Traffic Analyzer",
    description:
      "A practical network-security project using host discovery, service enumeration and Wireshark traffic analysis.",
    tags: ["Nmap", "Wireshark", "TCP/IP", "Packet Analysis"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-wrapper">
      <div className="section-label">03 / PROJECTS</div>
      <div className="section-heading">
        <h2>Security projects</h2>
        <span className="mono-note">// practical &amp; hands-on</span>
      </div>
      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <article key={project.number} className="project-card">
            <div className="project-number">{project.number}</div>
            <div className="project-content">
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
