interface SkillCategory {
  id: string;
  title: string;
  skills: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "01",
    title: "Security",
    skills: "Vulnerability assessment · System hardening · Log analysis · OWASP Top 10",
  },
  {
    id: "02",
    title: "Linux",
    skills: "Ubuntu · Kali · Shell scripting · Permissions · systemd · cron",
  },
  {
    id: "03",
    title: "Networking",
    skills: "TCP/IP · DNS · HTTP/HTTPS · Subnetting · Firewalls · Packet analysis",
  },
  {
    id: "04",
    title: "Programming",
    skills: "Python · Bash · C (basics)",
  },
  {
    id: "05",
    title: "Security Tools",
    skills: "Nmap · Wireshark · Burp Suite · Git",
  },
  {
    id: "06",
    title: "Virtualization",
    skills: "VirtualBox · VMware",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-wrapper">
      <div className="section-label">02 / SKILLS</div>
      <h2>My technical toolkit</h2>
      <div className="skills-grid">
        {SKILL_CATEGORIES.map((cat) => (
          <div key={cat.id} className="skill-card">
            <span>{cat.id}</span>
            <h3>{cat.title}</h3>
            <p>{cat.skills}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
