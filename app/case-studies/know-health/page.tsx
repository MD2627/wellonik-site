import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "Know Health — Logo Redesign Case Study | Wellonik Design Studio",
  description:
    "How Wellonik redesigned the Know Health logo into a clearer, lighter identity for an Ahmedabad diet clinic, keeping the pineapple and giving it room to lead.",
};

const slides = {
  beforeAfter: "/assets/case-study/know-health/before-after.jpg",
  oldLogo: "/assets/case-study/know-health/old-logo.jpg",
  newLogo: "/assets/case-study/know-health/new-logo.jpg",
  horizontalLogo: "/assets/case-study/know-health/new-logo-horizontal.jpg",
  mockups: "/assets/case-study/know-health/mockups.jpg",
};

const oldPoints = [
  ["A pineapple worth keeping", "Placed inside “KNOW”, it gave the clinic a memorable food cue."],
  ["Too many layers", "Oval, bevel, shading, outline and arched text compete for attention."],
  ["A hidden symbol", "Squeezed into the letter O, the pineapple loses its detail when small."],
  ["Mixed letter styles", "Outlined and solid letters make the name read unevenly."],
  ["Hard to adapt", "One fixed badge shape is awkward on narrow or small spaces."],
];

const newPoints = [
  ["The pineapple leads", "A standalone symbol with a crisp diamond grid, inspired by its skin."],
  ["Confident serif name", "Solid, even capitals feel trustworthy and read easily."],
  ["A line of encouragement", "The tagline changes from “Know Your Health” to “Don’t Lose Hope”."],
  ["Flexible system", "Stacked, horizontal, symbol-only and one-colour versions."],
];

const touchpoints = [
  ["Clinic signage", "The horizontal lockup reads clearly on the clinic signboard."],
  ["Social media", "The pineapple symbol works as a profile icon and across the feed."],
  ["Visiting cards", "Full-colour and one-colour versions on either side of the card."],
  ["Print and merchandise", "The identity carries onto the diet plan booklet and tote bag."],
];

const palette = [
  ["Leaf Green", "#127A2F", "Growth and health"],
  ["Sun Yellow", "#F6AD1E", "Energy"],
  ["Ripe Orange", "#E28311", "Warmth"],
];

function Points({ items }: { items: string[][] }) {
  return (
    <ol className="case-points">
      {items.map(([title, text]) => (
        <li key={title}>
          <strong>{title}</strong>
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

const sections = [
  {
    title: "The old logo, and what held it back.",
    media: (
      <Image
        unoptimized
        src={slides.oldLogo}
        width={1200}
        height={1200}
        alt="Know Health previous logo"
        className="case-study-slide case-logo-slide"
      />
    ),
    content: <Points items={oldPoints} />,
  },
  {
    title: "One symbol. One clear name.",
    media: (
      <div className="case-logo-stack">
        <Image
          unoptimized
          src={slides.newLogo}
          width={1400}
          height={1050}
          alt="Know Health redesigned stacked logo"
          className="case-study-slide case-logo-slide"
        />
        <Image
          unoptimized
          src={slides.horizontalLogo}
          width={1400}
          height={420}
          alt="Know Health redesigned horizontal logo"
          className="case-study-slide case-logo-slide"
        />
      </div>
    ),
    content: (
      <>
        <Points items={newPoints} />
        <div className="case-palette case-palette-3" aria-label="Brand palette">
          {palette.map(([name, hex, meaning]) => (
            <div key={hex}>
              <span style={{ background: hex }} />
              <small>
                <strong>{name}</strong>
                {hex}
                <br />
                {meaning}
              </small>
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    title: "Fresh on every touchpoint.",
    media: (
      <Image
        unoptimized
        src={slides.mockups}
        width={1600}
        height={1563}
        alt="Know Health identity on signage, visiting cards, social media, a diet plan booklet and a tote bag"
        className="case-study-slide"
      />
    ),
    content: <Points items={touchpoints} />,
  },
  {
    title: "Client review",
    content: (
      <>
        <blockquote className="case-quote">
          “Great experience working with Wellonik Design Studio! Ajay beautifully redesigned our Know Health logo
          with a minimal, modern, and unique approach. He understood our vision perfectly and delivered a clean,
          professional brand identity. Highly creative, cooperative, and professional. Highly recommended!”
        </blockquote>
        <p className="case-quote-by">
          <strong>Dt. Neha Patel</strong>
          <span>Founder, Know Health, Ahmedabad</span>
        </p>
      </>
    ),
  },
];

export default function KnowHealthCaseStudyPage() {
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
          <a href="/#case-study">Case Studies</a>
          <a href="/#about">About</a>
        </nav>
        <a className="button header-cta" href="/#contact">
          Start a project <span>↗</span>
        </a>
        <MobileNav />
      </header>

      <section className="case-study-page section-pad">
        <a className="back-link" href="/#case-study">
          ← Back to case studies
        </a>
        <p className="section-label">Logo redesign case study</p>
        <div className="case-study-hero">
          <div>
            <h1>
              Know Health.
              <br />
              <em>From a badge to a brand.</em>
            </h1>
            <p>
              A clearer, lighter identity for Know Health, keeping the pineapple and giving it room to lead.
            </p>
            <div className="case-study-meta">
              <div>
                <small>Client</small>
                <strong>Dt. Neha Patel</strong>
              </div>
              <div>
                <small>Service</small>
                <strong>Logo redesign</strong>
              </div>
              <div>
                <small>Industry</small>
                <strong>Diet clinic</strong>
              </div>
            </div>
          </div>
          <Image
            unoptimized
            src={slides.beforeAfter}
            width={1920}
            height={1080}
            alt="Know Health old and new logos"
            className="case-study-slide"
            priority
          />
        </div>

        <div className="case-study-story">
          <h2>
            The story, <em>step by step.</em>
          </h2>
          {sections.map((section, index) => {
            const hasMedia = "media" in section && Boolean(section.media);
            const imageLeft = hasMedia && index % 2 === 0;
            const copy = (
              <div className="case-study-copy">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{section.title}</h3>
                  {section.content}
                </div>
              </div>
            );

            return (
              <article
                className={`case-study-block${hasMedia ? " has-media" : ""}${imageLeft ? " is-image-left" : ""}`}
                key={section.title}
              >
                {imageLeft ? (
                  <>
                    <div className="case-study-media">{section.media}</div>
                    {copy}
                  </>
                ) : (
                  <>
                    {copy}
                    {hasMedia ? <div className="case-study-media">{section.media}</div> : null}
                  </>
                )}
              </article>
            );
          })}
        </div>

        <div className="case-study-cta">
          <h2>
            Need a brand that works <em>everywhere?</em>
          </h2>
          <a className="button dark" href="/#contact">
            Start a project <span>↗</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
