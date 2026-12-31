import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "The One Design — Logo Redesign Case Study | Wellonik Design Studio",
  description:
    "How Wellonik redesigned The One Design logo from a tall, technical mark into a compact, warm identity for a premium interior studio.",
};

const slides = {
  beforeAfter: "/assets/case-study/before-after.jpg",
  oldLogo: "/assets/case-study/old-logo.jpg",
  newLogo: "/assets/case-study/new-logo.jpg",
  website: "/assets/case-study/mockup-website.jpg",
  cards: "/assets/case-study/mockup-cards.jpg",
  apps: "/assets/case-study/mockup-apps.jpg",
};

const sections = [
  {
    title: "The old logo — A good idea, hard to use.",
    media: (
      <Image
        unoptimized
        src={slides.oldLogo}
        width={1200}
        height={1200}
        alt="The One Design previous logo"
        className="case-study-slide case-logo-slide"
      />
    ),
    content: (
      <>
        <p>
          The previous mark had a bold, memorable “one” wordmark and a pendant-lamp idea linked to interiors.
          The concept was strong, but the execution was difficult to use across real brand touchpoints.
        </p>
        <div className="case-split">
          <div>
            <h4>What worked</h4>
            <ul>
              <li>A bold, memorable “one” wordmark</li>
              <li>A pendant-lamp idea linked to interiors</li>
            </ul>
          </div>
          <div>
            <h4>What held it back</h4>
            <ol>
              <li>
                <strong>Power-button style “o”</strong>
                <span>Looked technical, not like interiors.</span>
              </li>
              <li>
                <strong>Three typefaces</strong>
                <span>Sans, serif and thin sans never felt like one brand.</span>
              </li>
              <li>
                <strong>Tall layout</strong>
                <span>Long hanging line did not fit headers or signboards.</span>
              </li>
              <li>
                <strong>Tiny details</strong>
                <span>Tagline and lamp details vanished at small sizes.</span>
              </li>
            </ol>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Approach — Simple brief, clear direction.",
    media: (
      <Image
        unoptimized
        src={slides.newLogo}
        width={1600}
        height={720}
        alt="The One Design redesigned logo"
        className="case-study-slide"
      />
    ),
    content: (
      <>
        <p>Four words set the direction for a premium interior brand, then the identity was explored and refined with the client.</p>
        <div className="case-steps">
          <article>
            <span>01</span>
            <div>
              <strong>Understand</strong>
              <p>Four words set the direction for a premium interior brand.</p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <strong>Explore</strong>
              <p>A first concept was shared with the client for review.</p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <strong>Refine</strong>
              <p>Feedback shaped a more ownable, warmer, lighter identity.</p>
            </div>
          </article>
        </div>
        <p className="case-keywords">Minimal · Warm · Architectural · Timeless</p>
      </>
    ),
  },
  {
    title: "The new logo — Better in every way.",
    media: (
      <div className="case-mockups">
        <Image
          unoptimized
          src={slides.website}
          width={2000}
          height={1250}
          alt="The One Design website using the new logo"
          className="case-study-slide"
        />
        <Image
          unoptimized
          src={slides.cards}
          width={2000}
          height={1250}
          alt="The One Design business cards using the new logo"
          className="case-study-slide"
        />
        <Image
          unoptimized
          src={slides.apps}
          width={2000}
          height={1250}
          alt="The One Design app icons and social mockups"
          className="case-study-slide"
        />
      </div>
    ),
    content: (
      <>
        <div className="case-compare">
          <article>
            <small>Was</small>
            <p>Power-button style “o”</p>
            <strong>Architectural T / 1 monogram</strong>
          </article>
          <article>
            <small>Was</small>
            <p>Three typefaces</p>
            <strong>One light, modern sans</strong>
          </article>
          <article>
            <small>Was</small>
            <p>Tall, detailed layout</p>
            <strong>Compact lockup that fits anywhere</strong>
          </article>
          <article>
            <small>Was</small>
            <p>Lost at small sizes</p>
            <strong>Clear down to a 16 px favicon</strong>
          </article>
        </div>
        <div className="case-palette" aria-label="Brand palette">
          <div>
            <span style={{ background: "#754C29" }} />
            <small>Brown #754C29</small>
          </div>
          <div>
            <span style={{ background: "#FAF7F2", border: "1px solid #ddd" }} />
            <small>Cream #FAF7F2</small>
          </div>
          <div>
            <span style={{ background: "#FFFFFF", border: "1px solid #ddd" }} />
            <small>White #FFFFFF</small>
          </div>
          <div>
            <span style={{ background: "#000000" }} />
            <small>Black #000000</small>
          </div>
        </div>
      </>
    ),
  },
  {
    title: "Client review",
    content: (
      <>
        <blockquote className="case-quote">
          “The team understood our vision and transformed it into a clean, modern and professional brand identity that perfectly reflects our interior design business. The final logo looks elegant and impactful.”
        </blockquote>
        <p className="case-quote-by">
          <strong>Prashant Javia &amp; Sachin Dangariya</strong>
          <span>The One Design</span>
        </p>
      </>
    ),
  },
];

export default function TheOneDesignCaseStudyPage() {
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
              The One Design.
              <br />
              <em>From hard to use to built to last.</em>
            </h1>
            <p>
              A premium interior brand needed a logo that felt warm, architectural and usable everywhere — from a
              website header to a 16 px favicon. We kept the idea of “one”, and rebuilt the identity around one
              voice and one monogram.
            </p>
            <div className="case-study-meta">
              <div>
                <small>Client</small>
                <strong>The One Design</strong>
              </div>
              <div>
                <small>Service</small>
                <strong>Logo redesign</strong>
              </div>
              <div>
                <small>Industry</small>
                <strong>Interior design</strong>
              </div>
            </div>
          </div>
          <Image
            unoptimized
            src={slides.beforeAfter}
            width={1920}
            height={1080}
            alt="The One Design old and new logos"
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
