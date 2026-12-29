import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "Web Design Services — Wellonik Design Studio",
  description:
    "Strategic, responsive websites that express your brand, guide visitors clearly and convert attention into action.",
};

const capabilities = [
  [
    "01",
    "Website strategy",
    "Audience journeys, competitive review, content priorities and a clear plan before pixels.",
  ],
  [
    "02",
    "UX & information architecture",
    "Simple navigation and purposeful page structures that help visitors find what matters.",
  ],
  [
    "03",
    "Responsive UI design",
    "Distinctive, brand-led interfaces designed to feel effortless across desktop, tablet and mobile.",
  ],
  [
    "04",
    "Conversion design",
    "Focused messaging, persuasive page flow and calls to action designed around real business goals.",
  ],
  [
    "05",
    "Design systems",
    "Reusable components, styles and interaction patterns that keep your website consistent as it grows.",
  ],
  [
    "06",
    "Launch support",
    "Developer-ready files, responsive specifications, quality checks and creative support through launch.",
  ],
];
const stages = [
  ["Discover", "Goals, audience, content and competitive context"],
  ["Structure", "Sitemap, page journeys and conversion flow"],
  ["Design", "Responsive interface and interactive prototype"],
  ["Launch", "Handoff, quality review and growth support"],
];

export default function WebDesignPage() {
  return (
    <main>
      <header className="site-header">
        <a href="/" aria-label="Wellonik Design Studio home">
          <Image
            unoptimized
            src="/assets/logo.svg"
            width={291}
            height={75}
            alt="Wellonik Design Studio"
            priority
          />
        </a>
        <nav aria-label="Main navigation">
          <a href="/#services">Services</a>
          <a href="/#process">Process</a>
          <a href="/#work">Work</a>
          <a href="/#case-study">Case Studies</a>
          <a href="/#about">About</a>
        </nav>
        <a className="button header-cta" href="/#contact">
          Start a project <span>↗</span>
        </a>
        <MobileNav />
      </header>

      {/* Hero Banner Section */}
      <section className="web-banner-hero" aria-label="Web design banner">
        <div className="web-banner-container">
          <div className="web-banner-col-left">
            <h1 className="web-banner-headline">
              <span className="line-1">Turning Ideas Into</span>
              <span className="line-2">Intuitive Digital</span>
              <span className="line-3">Experiences</span>
            </h1>

            <p className="web-banner-subtext">
              We design digital products and interfaces that feel natural to
              use, elevate your brand, and turn complex workflows into clear
              user journeys.
            </p>

            <div className="web-banner-cta-wrap">
              <a className="web-banner-button" href="/#contact">
                <span>Design your Product</span>
                <span className="web-banner-arrow" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <path
                      d="M0.833338 10C0.583336 10 0.416669 9.91667 0.250001 9.75C-0.0833338 9.41667 -0.0833338 8.91667 0.250001 8.58333L8.58338 0.25C8.91671 -0.0833333 9.41672 -0.0833333 9.75005 0.25C10.0834 0.583333 10.0834 1.08333 9.75005 1.41667L1.41667 9.75C1.25001 9.91667 1.08334 10 0.833338 10Z"
                      fill="black"
                    />
                    <path
                      d="M9.16736 9.16667C8.66736 9.16667 8.33402 8.83333 8.33402 8.33333V1.66667H1.66732C1.16732 1.66667 0.833984 1.33333 0.833984 0.833333C0.833984 0.333333 1.16732 0 1.66732 0H9.16736C9.66736 0 10.0007 0.333333 10.0007 0.833333V8.33333C10.0007 8.83333 9.66736 9.16667 9.16736 9.16667Z"
                      fill="black"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          <div
            className="web-banner-col-right"
            aria-label="Responsive website design laptop preview"
          >
            <div className="web-banner-laptop-frame">
              <Image
                unoptimized
                src="/assets/ui-ux.png"
                width={1268}
                height={902}
                alt="Built to engage. Designed to convert. Responsive e-commerce website design showcase on modern laptop"
                className="web-banner-laptop-img"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="identity-intro section-pad">
        <p className="section-label">01 — Digital experience</p>
        <div className="identity-intro-grid">
          <h2>
            Beautiful is good.
            <br />
            <em>Useful is better.</em>
          </h2>
          <div>
            <p className="large-copy">
              Your website should make the right first impression—and make the
              next step feel obvious.
            </p>
            <p>
              We connect brand expression, user behaviour and business goals.
              The result is a website that feels unmistakably yours, removes
              friction and gives every page a clear job.
            </p>
          </div>
        </div>
      </section>
      <section className="web-journey-section section-pad">
        <p className="section-label light">02 — The website journey</p>
        <div className="section-intro">
          <h2>
            Every screen moves visitors <em>forward.</em>
          </h2>
          <p>A connected journey from first impression to meaningful action.</p>
        </div>
        <div
          className="web-journey"
          aria-label="Website customer journey infographic"
        >
          {[
            ["01", "Arrive", "Immediate relevance"],
            ["02", "Explore", "Clear information"],
            ["03", "Trust", "Proof and confidence"],
            ["04", "Act", "Frictionless conversion"],
          ].map(([n, t, c]) => (
            <div key={n}>
              <span>{n}</span>
              <strong>{t}</strong>
              <small>{c}</small>
              <b>→</b>
            </div>
          ))}
        </div>
      </section>
      <section className="deliverables section-pad">
        <p className="section-label">03 — What we deliver</p>
        <div className="section-intro">
          <h2>
            Everything needed for a website that <em>earns attention.</em>
          </h2>
          <p>
            From strategic foundations to a complete, scalable interface system.
          </p>
        </div>
        <div className="deliverable-grid">
          {capabilities.map(([n, t, c]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{t}</h3>
              <p>{c}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="brand-process section-pad">
        <p className="section-label light">04 — How it works</p>
        <h2>
          From brief to <em>browser.</em>
        </h2>
        <div className="brand-process-track">
          {stages.map(([t, c], i) => (
            <article key={t}>
              <span>0{i + 1}</span>
              <div>
                <h3>{t}</h3>
                <p>{c}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="service-cta section-pad">
        <p className="section-label">05 — Build your website</p>
        <div>
          <h2>
            Ready for a website that makes your brand <em>feel inevitable?</em>
          </h2>
          <a className="button dark" href="/#contact">
            Book a free consultation <span>↗</span>
          </a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
