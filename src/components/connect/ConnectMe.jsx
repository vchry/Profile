import "./ConnectMe.css";

const socialLinks = [
  {
    id: "instagram",
    href: "https://www.instagram.com/v_chry14/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4.5"/>
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    id: "facebook",
    href: "https://www.facebook.com/profile.php?id=100077486299009",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/amar-vishwakarma-92a36832b/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
];

export default function ConnectMe() {
  return (
    <section className="connect-section">
      <h2 className="connect-heading">Connect Me</h2>
      <div className="connect-links">
        {socialLinks.map((s) => (
          <a
            key={s.id}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-link"
          >
            <span className="connect-icon">{s.icon}</span>
          </a>
        ))}
      </div>
    </section>
  );
}