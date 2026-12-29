import Image from "next/image";

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/wellonik1221/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="17.35" cy="6.65" r="1.15" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/p/Wellonik-Design-Studio-100089085482852/",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M14.2 22v-8.1h2.7l.4-3.15h-3.1V8.75c0-.9.25-1.5 1.55-1.5H17.5V4.4c-.3-.04-1.25-.12-2.4-.12-2.35 0-3.95 1.43-3.95 4.07v2.27H8.5v3.15h2.65V22h3.05Z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://in.linkedin.com/company/wellonik-design-studio",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6.1 9.15H3.35V20.5H6.1V9.15ZM4.72 3.5A1.6 1.6 0 1 0 4.74 6.7a1.6 1.6 0 0 0-.02-3.2ZM20.65 20.5h-2.74v-5.5c0-1.31-.02-3-1.83-3-1.84 0-2.12 1.43-2.12 2.9v5.6H11.22V9.15h2.63v1.55h.04c.37-.7 1.26-1.43 2.6-1.43 2.78 0 3.3 1.83 3.3 4.21V20.5Z"
        />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer>
      <Image unoptimized src="/assets/logo-footer.svg" width={291} height={76} alt="Wellonik Design Studio" />
      <p>Global graphic design & digital agency.</p>
      <div className="footer-social" aria-label="Social media">
        {socials.map(({ label, href, icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
            {icon}
          </a>
        ))}
      </div>
      <div className="footer-links">
        <a href="/#services">Services</a>
        <a href="/#work">Portfolio</a>
        <a href="/case-studies/the-one-design">Case Study</a>
        <a href="/#contact">Contact</a>
        <a href="/faq">FAQ</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="https://www.behance.net/wellonikdesign2021" target="_blank" rel="noreferrer">Behance</a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Wellonik Design Studio.</span>
      </div>
    </footer>
  );
}
