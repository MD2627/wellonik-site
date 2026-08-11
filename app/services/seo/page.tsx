import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "SEO Optimization Services — Wellonik Design Studio",
  description: "Keyword research, on-page optimization, technical SEO and authority building that help your brand rank higher and attract qualified traffic.",
};

const deliverables = [
  ["01", "Technical SEO audit", "Comprehensive audit of site speed, crawlability, indexation, mobile usability and site structure."],
  ["02", "Keyword strategy & research", "High-intent search query research, competitor keyword mapping and semantic content planning."],
  ["03", "On-page optimization", "Title tags, meta descriptions, header structures, internal link strategy and image alt optimizations."],
  ["04", "Content optimization", "Structuring landing pages and blog content to rank for high-conversion industry queries."],
  ["05", "Local & global SEO", "Optimizing Google Business Profile, local citations, and international search presence."],
  ["06", "Performance tracking", "Monthly organic growth analytics, keyword rank tracking and continuous search refinement."],
];

const stages = [
  ["Audit", "Deep technical analysis & keyword opportunity discovery"],
  ["Strategy", "Custom roadmap aligning search intent with conversion goals"],
  ["Optimize", "On-page refinements, speed enhancement & content tuning"],
  ["Grow", "Continuous tracking, authority building & rank monitoring"],
];

export default function SeoPage() {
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
          <p className="eyebrow"><span /> SEO Optimization</p>
          <h1>Rank higher.<br /><em>Attract quality</em><br />traffic.</h1>
          <p className="lede">We build data-driven SEO strategies that elevate search rankings, drive high-intent organic visitors, and build long-term search authority.</p>
          <a className="button dark" href="/#contact">Boost your ranking <span>↗</span></a>
        </div>
        <div className="service-hero-art">
          <div className="art-card art-card-one">
            <Image unoptimized src="/assets/work-web.png" fill sizes="45vw" alt="SEO optimization by Wellonik" priority />
          </div>
          <div className="art-card art-card-two">
            <Image unoptimized src="/assets/work-social.png" fill sizes="28vw" alt="Digital growth by Wellonik" />
          </div>
          <div className="art-stamp">Keywords<br />× Authority<br />× Organic Growth</div>
        </div>
      </section>

      <section className="identity-intro section-pad">
        <p className="section-label">01 — Search with strategy</p>
        <div className="identity-intro-grid">
          <h2>Be found by people<br /><em>actively searching for you.</em></h2>
          <div>
            <p className="large-copy">SEO is not just about rankings—it’s about connecting qualified buyers with your brand at the exact moment of intent.</p>
            <p>We combine technical excellence, strategic keyword targeting, and conversion-oriented content optimization to turn organic search into a predictable growth channel.</p>
          </div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">02 — What we deliver</p>
        <div className="section-intro">
          <h2>Comprehensive search engine <em>optimization services.</em></h2>
          <p>From deep technical audits to sustained rank growth and analytics.</p>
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
        <h2>From audit to <em>sustained growth.</em></h2>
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
        <p className="section-label">04 — Dominate organic search</p>
        <div>
          <h2>Ready to get your brand to the <em>top of Google?</em></h2>
          <a className="button dark" href="/#contact">Book an SEO audit <span>↗</span></a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
