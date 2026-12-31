import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "UI / UX Design Services — Wellonik Design Studio",
  description:
    "Intuitive digital experiences shaped around real user behaviour, improving usability, satisfaction and product conversion.",
};

const deliverables = [
  [
    "01",
    "User research & personas",
    "Data-driven audience insights, user journeys and behavioral persona mapping.",
  ],
  [
    "02",
    "Wireframing & architecture",
    "Information architecture, sitemaps and low-fidelity structural wireframes.",
  ],
  [
    "03",
    "Interactive prototyping",
    "Clickable prototypes testing interactions, user flows and task completion.",
  ],
  [
    "04",
    "UI system & components",
    "Scalable design systems, component libraries, typography and color palettes.",
  ],
  [
    "05",
    "Usability testing",
    "Real user validation, feedback analysis and iterative usability refinements.",
  ],
  [
    "06",
    "Developer handoff",
    "Pixel-perfect specifications, component documentation and dev collaboration.",
  ],
];

const stages = [
  ["Discover", "User research, competitor audit & goal definition"],
  ["Structure", "Wireframes, sitemaps & information architecture"],
  ["Design", "High-fidelity UI, component systems & micro-interactions"],
  ["Validate", "Usability testing, refinement & developer handoff"],
];

export default function UiUxPage() {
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
        <p className="section-label">01 — Experience first</p>
        <div className="identity-intro-grid">
          <h2>
            Design for humans.
            <br />
            <em>Built for outcomes.</em>
          </h2>
          <div>
            <p className="large-copy">
              Great UI/UX isn’t just about making things look clean. It’s about
              solving real user problems effortlessly.
            </p>
            <p>
              We align your business goals with deep user research to deliver
              interface designs that reduce drop-off, increase engagement, and
              make every interaction feel delightful.
            </p>
          </div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">02 — What we deliver</p>
        <div className="section-intro">
          <h2>
            End-to-end interface and <em>experience design.</em>
          </h2>
          <p>
            From initial user research to complete design systems ready for
            development.
          </p>
        </div>
        <div className="deliverable-grid">
          {deliverables.map(([n, title, copy]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="brand-process section-pad">
        <p className="section-label light">03 — How it works</p>
        <h2>
          From research to <em>pixel-perfect UI.</em>
        </h2>
        <div className="brand-process-track">
          {stages.map(([title, copy], i) => (
            <article key={title}>
              <span>0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="service-cta section-pad">
        <p className="section-label">04 — Elevate your product</p>
        <div>
          <h2>
            Ready to transform your <em>user experience?</em>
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
