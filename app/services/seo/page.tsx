import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "SEO Optimization Services — Wellonik Design Studio",
  description:
    "Keyword research, on-page optimization, technical SEO and authority building that help your brand rank higher and attract qualified traffic.",
};

const deliverables = [
  [
    "01",
    "Technical SEO audit",
    "Comprehensive audit of site speed, crawlability, indexation, mobile usability and site structure.",
  ],
  [
    "02",
    "Keyword strategy & research",
    "High-intent search query research, competitor keyword mapping and semantic content planning.",
  ],
  [
    "03",
    "On-page optimization",
    "Title tags, meta descriptions, header structures, internal link strategy and image alt optimizations.",
  ],
  [
    "04",
    "Content optimization",
    "Structuring landing pages and blog content to rank for high-conversion industry queries.",
  ],
  [
    "05",
    "Local & global SEO",
    "Optimizing Google Business Profile, local citations, and international search presence.",
  ],
  [
    "06",
    "Performance tracking",
    "Monthly organic growth analytics, keyword rank tracking and continuous search refinement.",
  ],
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
      <section
        className="web-banner-hero seo-banner"
        aria-label="Web design banner"
      >
        <div className="web-banner-container">
          <div className="web-banner-col-left">
            <h1 className="web-banner-headline">
              <span className="line-1">Rank higher.</span>
              <span className="line-2">Attract quality</span>
              <span className="line-3">traffic.</span>
            </h1>

            <p className="web-banner-subtext">
              We build data-driven SEO strategies that elevate search rankings,
              drive high-intent organic visitors, and build long-term search
              authority.
            </p>

            <div className="web-banner-cta-wrap">
              <a className="web-banner-button" href="/#contact">
                <span>Boost your Ranking</span>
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
                src="/assets/seo-banner.png"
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
        <p className="section-label">01 — Search with strategy</p>
        <div className="identity-intro-grid">
          <h2>
            Be found by people
            <br />
            <em>actively searching for you.</em>
          </h2>
          <div>
            <p className="large-copy">
              SEO is not just about rankings—it’s about connecting qualified
              buyers with your brand at the exact moment of intent.
            </p>
            <p>
              We combine technical excellence, strategic keyword targeting, and
              conversion-oriented content optimization to turn organic search
              into a predictable growth channel.
            </p>
          </div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">02 — What we deliver</p>
        <div className="section-intro">
          <h2>
            Comprehensive search engine <em>optimization services.</em>
          </h2>
          <p>
            From deep technical audits to sustained rank growth and analytics.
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
          From audit to <em>sustained growth.</em>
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
        <p className="section-label">04 — Dominate organic search</p>
        <div>
          <h2>
            Ready to get your brand to the <em>top of Google?</em>
          </h2>
          <a className="button dark" href="/#contact">
            Book an SEO audit <span>↗</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
