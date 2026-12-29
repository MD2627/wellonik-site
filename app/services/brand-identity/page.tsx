import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "Brand Identity & Graphic Design — Wellonik Design Studio",
  description:
    "Strategy-led brand identity and graphic design that builds recognition, trust and a consistent visual presence.",
};

const deliverables = [
  [
    "01",
    "Logo systems",
    "Primary and secondary marks, responsive lockups, icons and practical usage rules.",
  ],
  [
    "02",
    "Visual identity",
    "Colour, typography, graphic language, art direction and a recognisable visual rhythm.",
  ],
  [
    "03",
    "Brand guidelines",
    "A clear, usable playbook that keeps every team, partner and touchpoint consistent.",
  ],
  [
    "04",
    "Business essentials",
    "Business cards, letterheads, envelopes, presentations and internal brand materials.",
  ],
  [
    "05",
    "Marketing design",
    "Brochures, flyers, menus, infographics, advertising and social campaign assets.",
  ],
  [
    "06",
    "Packaging design",
    "Distinctive packaging systems that protect the product, tell its story and earn attention.",
  ],
];

const stages = [
  ["Discover", "Audience, category and competitor research"],
  ["Define", "Positioning, personality and creative direction"],
  ["Design", "Identity concepts and a scalable visual system"],
  ["Deploy", "Guidelines, assets and launch-ready applications"],
];

export default function BrandIdentityPage() {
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
              <span className="line-1">Turn Your Brand</span>
              <span className="line-2">Into a Visual</span>
              <span className="line-3">Experience</span>
            </h1>

            <p className="web-banner-subtext">
              We craft distinctive brand identities and thoughtful graphic
              designs that connect with your audience and leave a lasting
              impression.
            </p>

            <div className="web-banner-cta-wrap">
              <a className="web-banner-button" href="/#contact">
                <span>Build your Brand</span>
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
                src="/assets/brand-identity-banner.png"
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
        <p className="section-label">01 — Identity with intent</p>
        <div className="identity-intro-grid">
          <h2>
            A logo is a mark.
            <br />A brand is a <em>system.</em>
          </h2>
          <div>
            <p className="large-copy">
              Your identity should do more than look polished. It should
              communicate who you are before a word is spoken.
            </p>
            <p>
              We connect positioning and personality to every visual choice,
              creating a flexible system that works everywhere—from a tiny
              profile icon to packaging, presentations, campaigns and digital
              products.
            </p>
          </div>
        </div>
      </section>

      <section className="identity-system section-pad">
        <p className="section-label light">02 — The identity system</p>
        <div className="section-intro">
          <h2>
            One strategic core.
            <br />
            <em>Every brand touchpoint.</em>
          </h2>
          <p>
            A practical visual system designed to stay coherent as your business
            grows.
          </p>
        </div>
        <div
          className="identity-map"
          aria-label="Brand identity system infographic"
        >
          <div className="identity-core">
            <small>Your strategic core</small>
            <strong>
              Positioning
              <br />+ Purpose
            </strong>
          </div>
          <div className="identity-orbit orbit-one">
            <b>Logo</b>
            <span>Recognition</span>
          </div>
          <div className="identity-orbit orbit-two">
            <b>Colour</b>
            <span>Emotion</span>
          </div>
          <div className="identity-orbit orbit-three">
            <b>Type</b>
            <span>Voice</span>
          </div>
          <div className="identity-orbit orbit-four">
            <b>Imagery</b>
            <span>Expression</span>
          </div>
          <div className="identity-orbit orbit-five">
            <b>Layout</b>
            <span>Consistency</span>
          </div>
          <div className="identity-orbit orbit-six">
            <b>Motion</b>
            <span>Energy</span>
          </div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">03 — What we create</p>
        <div className="section-intro">
          <h2>
            Everything your brand needs to <em>show up well.</em>
          </h2>
          <p>
            Choose a focused identity engagement or build a complete brand
            ecosystem with one dedicated team.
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
        <p className="section-label light">04 — How it works</p>
        <h2>
          From insight to <em>identity.</em>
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
        <p className="section-label">05 — Start your identity</p>
        <div>
          <h2>
            Ready to look like the brand you’re <em>becoming?</em>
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
