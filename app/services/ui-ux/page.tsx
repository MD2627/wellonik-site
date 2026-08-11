import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "UI / UX Design Services — Wellonik Design Studio",
  description: "Intuitive digital experiences shaped around real user behaviour, improving usability, satisfaction and product conversion.",
};

const deliverables = [
  ["01", "User research & personas", "Data-driven audience insights, user journeys and behavioral persona mapping."],
  ["02", "Wireframing & architecture", "Information architecture, sitemaps and low-fidelity structural wireframes."],
  ["03", "Interactive prototyping", "Clickable prototypes testing interactions, user flows and task completion."],
  ["04", "UI system & components", "Scalable design systems, component libraries, typography and color palettes."],
  ["05", "Usability testing", "Real user validation, feedback analysis and iterative usability refinements."],
  ["06", "Developer handoff", "Pixel-perfect specifications, component documentation and dev collaboration."],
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
          <Image unoptimized src="/assets/logo.svg" width={291} height={75} alt="Wellonik Design Studio" priority />
        </a>
        <nav aria-label="Main navigation">
          <a href="/#services">Services</a>
          <a href="/#process">Process</a>
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
        </nav>
        <a className="button header-cta" href="/#contact">
          Start a project <span>↗</span>
        </a>
        <MobileNav />
      </header>

      <section className="service-hero">
        <div className="service-hero-copy">
          <a className="back-link" href="/#services">← All services</a>
          <p className="eyebrow"><span /> UI / UX Design</p>
          <h1>Intuitive interfaces.<br /><em>Frictionless</em><br />experiences.</h1>
          <p className="lede">We design digital products and interfaces that feel natural to use, elevate your brand, and turn complex workflows into clear user journeys.</p>
          <a className="button dark" href="/#contact">Design your product <span>↗</span></a>
        </div>
        <div className="service-hero-art">
          <div className="art-card art-card-one">
            <Image unoptimized src="/assets/work-ui.png" fill sizes="45vw" alt="UI UX Design by Wellonik" priority />
          </div>
          <div className="art-card art-card-two">
            <Image unoptimized src="/assets/work-web.png" fill sizes="28vw" alt="Web interface design by Wellonik" />
          </div>
          <div className="art-stamp">Research<br />× Design<br />× Usability</div>
        </div>
      </section>

      <section className="identity-intro section-pad">
        <p className="section-label">01 — Experience first</p>
        <div className="identity-intro-grid">
          <h2>Design for humans.<br /><em>Built for outcomes.</em></h2>
          <div>
            <p className="large-copy">Great UI/UX isn’t just about making things look clean. It’s about solving real user problems effortlessly.</p>
            <p>We align your business goals with deep user research to deliver interface designs that reduce drop-off, increase engagement, and make every interaction feel delightful.</p>
          </div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">02 — What we deliver</p>
        <div className="section-intro">
          <h2>End-to-end interface and <em>experience design.</em></h2>
          <p>From initial user research to complete design systems ready for development.</p>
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
        <h2>From research to <em>pixel-perfect UI.</em></h2>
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
          <h2>Ready to transform your <em>user experience?</em></h2>
          <a className="button dark" href="/#contact">Book a free consultation <span>↗</span></a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
