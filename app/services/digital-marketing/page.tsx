import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "Digital Marketing Services — Wellonik Design Studio",
  description:
    "Data-led digital marketing campaigns that build reach, generate qualified demand and turn attention into measurable growth.",
};

const capabilities = [
  [
    "01",
    "Campaign strategy",
    "Clear objectives, audience segments, channel roles and a practical roadmap tied to business outcomes.",
  ],
  [
    "02",
    "Paid social",
    "Targeted campaigns across Meta and social platforms, with creative testing and continuous optimisation.",
  ],
  [
    "03",
    "Search advertising",
    "Intent-led search campaigns designed to capture demand and convert high-value prospects efficiently.",
  ],
  [
    "04",
    "Content strategy",
    "Content pillars, campaign concepts and publishing plans that build authority and consistent engagement.",
  ],
  [
    "05",
    "Creative production",
    "Performance-minded ad creative, landing visuals and campaign assets made to earn attention.",
  ],
  [
    "06",
    "Analytics & reporting",
    "Transparent dashboards, actionable insights and a clear view of what to scale, refine or stop.",
  ],
];

const stages = [
  ["Diagnose", "Audit performance, audience and market opportunity"],
  ["Plan", "Define goals, channels, offers and measurement"],
  ["Launch", "Build campaigns, creative and conversion journeys"],
  ["Optimise", "Test, learn and scale what produces real growth"],
];

export default function DigitalMarketingPage() {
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
              <span className="line-1">Turn attention</span>
              <span className="line-2">into action.</span>
              <span className="line-3">Action into growth.</span>
            </h1>

            <p className="web-banner-subtext">
              We combine strategy, creative and data to reach the right
              audience, create qualified demand and produce measurable momentum
              for your business.
            </p>

            <div className="web-banner-cta-wrap">
              <a className="web-banner-button" href="/#contact">
                <span>Plan your Growth</span>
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
                src="/assets/digital-marketing.png"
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
        <p className="section-label">01 — Marketing with intent</p>
        <div className="identity-intro-grid">
          <h2>
            More than clicks.
            <br />
            <em>Meaningful growth.</em>
          </h2>
          <div>
            <p className="large-copy">
              Good marketing does not simply make noise. It creates a clear path
              from first impression to lasting customer value.
            </p>
            <p>
              We connect audience insight, persuasive creative, paid
              distribution and continuous optimisation. Every campaign has a
              purpose, every channel has a role and every decision is tied to
              evidence.
            </p>
          </div>
        </div>
      </section>

      <section className="marketing-funnel-section section-pad">
        <p className="section-label light">02 — The growth engine</p>
        <div className="section-intro">
          <h2>
            A connected journey from <em>reach to revenue.</em>
          </h2>
          <p>
            Each stage feeds the next, creating a repeatable system that gets
            smarter over time.
          </p>
        </div>
        <div
          className="growth-funnel"
          aria-label="Digital marketing growth funnel infographic"
        >
          <div className="funnel-step">
            <span>01</span>
            <strong>Reach</strong>
            <small>Find the right audience</small>
          </div>
          <div className="funnel-step">
            <span>02</span>
            <strong>Engage</strong>
            <small>Earn attention with relevance</small>
          </div>
          <div className="funnel-step">
            <span>03</span>
            <strong>Convert</strong>
            <small>Turn intent into action</small>
          </div>
          <div className="funnel-step">
            <span>04</span>
            <strong>Retain</strong>
            <small>Grow customer value</small>
          </div>
          <div className="funnel-output">
            <small>Compounding outcome</small>
            <strong>
              Sustainable
              <br />
              growth
            </strong>
          </div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">03 — What we deliver</p>
        <div className="section-intro">
          <h2>
            Every capability needed to <em>move the numbers.</em>
          </h2>
          <p>
            Build a focused campaign or an always-on growth programme with one
            strategy and creative team.
          </p>
        </div>
        <div className="deliverable-grid">
          {capabilities.map(([n, title, copy]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="brand-process section-pad">
        <p className="section-label light">04 — How it works</p>
        <h2>
          From opportunity to <em>optimisation.</em>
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
        <p className="section-label">05 — Start growing</p>
        <div>
          <h2>
            Ready to turn your marketing into a <em>growth engine?</em>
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
