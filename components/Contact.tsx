const CONTACT_LINKS = [
  {
    type: "EMAIL",
    label: "Send me a mail ↗",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=tanishakul0822@gmail.com",
  },
  {
    type: "GITHUB",
    label: "View GitHub ↗",
    href: "https://github.com/TanishaKul",
  },
  {
    type: "LINKEDIN",
    label: "View LinkedIn ↗",
    href: "https://www.linkedin.com/in/tanisha-kulshrestha-60790b2a5/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-wrapper contact">
      <div className="section-label">05 / CONTACT</div>
      <h2>
        Let&apos;s build something
        <br />
        <span>worth securing.</span>
      </h2>
      <p>Open to internships, projects and opportunities to learn.</p>

      <div className="contact-links">
        {CONTACT_LINKS.map((link) => (
          <a
            key={link.type}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{link.type}</span>
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
