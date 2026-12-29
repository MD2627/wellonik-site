import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "Social Media Design Services — Wellonik Design Studio",
  description:
    "Strategic social media design that builds a recognisable presence, earns engagement and turns content into community.",
};

const capabilities = [
  [
    "01",
    "Social visual direction",
    "A recognisable content style built from your brand, audience and channel behaviour.",
  ],
  [
    "02",
    "Campaign concepts",
    "Creative ideas and repeatable formats that give every campaign a clear hook and identity.",
  ],
  [
    "03",
    "Post & carousel design",
    "Scroll-stopping static posts and educational carousels shaped for clarity and saves.",
  ],
  [
    "04",
    "Stories & short-form covers",
    "Fast, flexible formats for announcements, launches, highlights and video series.",
  ],
  [
    "05",
    "Paid social creative",
    "Performance-minded ad variations built to test messages, visuals and offers quickly.",
  ],
  [
    "06",
    "Content design systems",
    "Templates, rules and reusable components that make consistent publishing easier.",
  ],
];
const stages = [
  ["Listen", "Audience, platform and content performance review"],
  ["Shape", "Visual direction, pillars and recurring formats"],
  ["Create", "Campaign-ready content and design variations"],
  ["Evolve", "Learn from performance and refresh what works"],
];

export default function SocialMediaDesignPage() {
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
              <span className="line-1">Where Creativity</span>
              <span className="line-2">Meets Social</span>
              <span className="line-3">Media</span>
            </h1>

            <p className="web-banner-subtext">
              Creative, on-brand visuals designed to capture attention, spark
              engagement, and make your brand stand out across every social
              platform.
            </p>

            <div className="web-banner-cta-wrap">
              <a className="web-banner-button" href="/#contact">
                <span>Build your Social Brand</span>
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
                src="/assets/social-media-banner.png"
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
        <p className="section-label">01 — Content with character</p>
        <div className="identity-intro-grid">
          <h2>
            Consistent enough to know.
            <br />
            <em>Fresh enough to follow.</em>
          </h2>
          <div>
            <p className="large-copy">
              Great social design gives every post a purpose—and gives your
              audience a reason to pause.
            </p>
            <p>
              We translate your brand into a flexible content language:
              recognisable at a glance, adaptable across formats and designed
              around what people actually watch, save, share and remember.
            </p>
          </div>
        </div>
      </section>
      <section className="social-engine-section section-pad">
        <p className="section-label light">02 — The content engine</p>
        <div className="section-intro">
          <h2>
            From brand idea to <em>active community.</em>
          </h2>
          <p>
            A repeatable system that turns strategy into consistent, engaging
            content.
          </p>
        </div>
        <div
          className="social-engine"
          aria-label="Social media content engine infographic"
        >
          <div className="engine-core">
            <small>Brand core</small>
            <strong>Voice + Value</strong>
          </div>
          {[
            ["01", "Pillars", "What you talk about"],
            ["02", "Formats", "How you show it"],
            ["04", "Learning", "What improves next"],
            ["03", "Rhythm", "When you appear"],
          ].map(([n, t, c], i) => (
            <div className={`engine-card engine-${i + 1}`} key={n}>
              <span>{n}</span>
              <b>{t}</b>
              <small>{c}</small>
            </div>
          ))}
        </div>
      </section>
      <section className="deliverables section-pad">
        <p className="section-label">03 — What we create</p>
        <div className="section-intro">
          <h2>
            Every format your brand needs to <em>stay visible.</em>
          </h2>
          <p>
            Campaigns, always-on content and reusable systems—designed as one
            coherent presence.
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
          From audience insight to <em>daily relevance.</em>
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
        <p className="section-label">05 — Grow your presence</p>
        <div>
          <h2>
            Ready to make your feed feel <em>unmistakably yours?</em>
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
