import Image from "next/image";
import { ContactForm } from "./components/ContactForm";
import { Footer } from "./components/Footer";
import { MobileNav } from "./components/MobileNav";
import { Testimonials } from "./components/Testimonials";

const services = [
  [
    "01",
    "Brand identity & graphic design",
    "From a distinctive logo to a complete visual system identity guides, stationery, packaging, brochures, infographics, menus and campaign creative.",
    "/services/brand-identity",
  ],
  [
    "02",
    "Web design",
    "Clean, thoughtful websites that pair brand expression with seamless functionality and a frictionless customer journey.",
    "/services/web-design",
  ],
  [
    "03",
    "Social media design",
    "Scroll-stopping, brand-consistent content built to clarify your message, spark engagement and grow a loyal audience.",
    "/services/social-media-design",
  ],
  [
    "04",
    "Digital marketing",
    "Data-led campaigns and content strategy that find the right audience, turn attention into action and create measurable growth.",
    "/services/digital-marketing",
  ],
  [
    "05",
    "UI / UX design",
    "Intuitive digital experiences shaped around real user behaviour improving usability, satisfaction and every product touchpoint.",
    "/services/ui-ux",
  ],
  [
    "06",
    "SEO",
    "Keyword research, on-page optimisation, link building and performance tracking that help your brand rank, attract quality traffic and stay ahead.",
    "/services/seo",
  ],
];

const process = [
  [
    "01",
    "Research & discovery",
    "We study your industry, competitors, audience and market so every decision starts with evidence.",
  ],
  [
    "02",
    "Strategic planning",
    "We align business goals and creative direction, designing for recognition, recall and long-term equity.",
  ],
  [
    "03",
    "Design & refinement",
    "We collaborate closely, explore with purpose and refine until the work truly reflects your vision.",
  ],
  [
    "04",
    "Delivery & growth",
    "You receive polished, launch-ready assets with a creative partner ready for what comes next.",
  ],
];

const whyPoints = [
  [
    "Strategy before aesthetics",
    "We ground every design decision in deep audience research, market context, and business goals.",
  ],
  [
    "One agency, every discipline",
    "From visual identity to web development and digital marketing, all executed seamlessly under one roof.",
  ],
  [
    "Unlimited refinements",
    "We iterate collaboratively until the final output perfectly aligns with your vision and expectations.",
  ],
  [
    "Proven 550+ client track record",
    "Trusted by founders, Shark Tank ventures, and growing enterprises across global markets.",
  ],
  [
    "Fast, reliable delivery",
    "Strict milestone management and clear communication ensure your projects launch on schedule.",
  ],
  [
    "A long-term creative partner",
    "We stay in your corner as an extended team to help your brand evolve and scale continuously.",
  ],
];

const workItems = [
  [
    "/assets/Web-design.jpg",
    "Brand identity & graphic design",
    "Logo & identity",
  ],
  ["/assets/social-media-design.jpg", "Web design", "Web experience"],
  [
    "/assets/digital-marketing.jpg",
    "Social media design",
    "Creative direction",
  ],
  [
    "/assets/brand-identity-graphic-design.jpg",
    "Digital marketing",
    "Visual Ecosystem",
  ],
  ["/assets/ui-ux-design.jpg", "UI / UX Design", "Product & Mobile UI"],
  ["/assets/Seo.jpg", "SEO", "Marketing Design"],
];

const caseStudies = [
  {
    href: "/case-studies/the-one-design",
    image: "/assets/case-study/before-after.jpg",
    client: "The One Design",
    service: "Logo redesign",
    summary: "A compact, warm identity for a premium interior studio.",
  },
  {
    href: "/case-studies/know-health",
    image: "/assets/case-study/know-health/before-after.jpg",
    client: "Know Health",
    service: "Logo redesign",
    summary: "A clearer, lighter identity for a diet clinic in Ahmedabad.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a href="#top" aria-label="Wellonik Design Studio home">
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
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#work">Work</a>
          <a href="#case-study">Case Studies</a>
          <a href="#about">About</a>
        </nav>
        <a className="button header-cta" href="#contact">
          Start a project <span>↗</span>
        </a>
        <MobileNav />
      </header>

      <section className="hero" id="top">
        <div className="hero-top-heading">
          <h1>
            <span>Empowering Brands</span>
            <span>Through Creative Solutions</span>
          </h1>
          {/* Top Right Dot Grid Pattern */}
          <div className="hero-dot-pattern dot-top-right" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="83"
              height="100"
              viewBox="0 0 83 100"
              fill="none"
            >
              <circle
                cx="2.5"
                cy="21.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="22.5"
                cy="21.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="42.5"
                cy="21.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="62.5"
                cy="21.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="82.5"
                cy="21.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="2.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="22.5"
                cy="2.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="42.5"
                cy="2.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="62.5"
                cy="2.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="82.5"
                cy="2.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="40.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="22.5"
                cy="40.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="42.5"
                cy="40.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="62.5"
                cy="40.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="82.5"
                cy="40.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="59.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="22.5"
                cy="59.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="42.5"
                cy="59.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="62.5"
                cy="59.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="82.5"
                cy="59.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="78.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="22.5"
                cy="78.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="42.5"
                cy="78.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="62.5"
                cy="78.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="82.5"
                cy="78.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="97.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="22.5"
                cy="97.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="42.5"
                cy="97.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="62.5"
                cy="97.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="82.5"
                cy="97.5"
                r="2.5"
                fill="black"
                fillOpacity="0.2"
              />
            </svg>
          </div>
        </div>

        <div className="hero-content-container">
          {/* Left Column: Description & Actions */}
          <div className="hero-left-col">
            <p className="hero-description">
              Wellonik Design Studio Crafts Premium Brand Identities, Digital
              Experiences And Marketing Strategies For Businesses That Refuse To
              Blend In.
            </p>
            <div className="hero-cta-group">
              <a className="hero-pill-button" href="#contact">
                Book a Strategy call
              </a>
              <a className="hero-work-link" href="#work">
                View Our Work{" "}
                <span className="arrow">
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

          {/* Center Column: Woman Image with Concentric Background & Arrow */}
          <div className="hero-center-col">
            <div className="hero-woman-wrapper">
              <Image
                src="/assets/hero-woman.png"
                alt="Empowering Brands Through Creative Solutions"
                width={440}
                height={500}
                priority
                unoptimized
                className="hero-woman-img"
              />
            </div>

            {/* Hand-drawn Yellow Spiral Arrow */}
            <div className="hero-arrow-svg" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="145"
                height="191"
                viewBox="0 0 145 191"
                fill="none"
              >
                <path
                  d="M139.294 6.89119C143.907 29.5067 136.316 55.3704 123.752 74.248C111.717 92.3253 89.5483 111.777 65.9613 105.441C57.3679 103.134 50.2209 95.7337 54.4089 86.5632C58.2944 78.0424 68.2302 75.5756 76.2942 79.756C98.0756 91.0449 87.7521 123.537 77.0978 138.987C70.3668 148.76 61.3007 156.924 50.8449 162.592C41.1454 167.845 28.7232 172.289 17.5584 170.66C15.9513 170.425 15.9891 167.742 17.5584 167.469C25.9438 166.037 34.0173 165.331 41.9962 162.092C50.2777 158.731 57.8879 153.685 64.3259 147.527C77.1073 135.306 88.1492 115.214 84.2826 97.0047C82.2312 87.3541 70.0643 75.3873 60.4687 84.5389C56.5833 88.2485 55.5528 94.199 59.6935 98.1346C63.475 101.722 69.5159 102.795 74.5264 102.842C94.9369 103.04 112.313 86.1489 122.542 70.1241C128.327 61.0572 132.563 51.0488 135.087 40.6073C137.791 29.4313 137.743 18.5379 137.318 7.15481C137.271 6.04381 139.067 5.77077 139.294 6.89119Z"
                  fill="#FFC514"
                />
                <path
                  d="M138.272 0.6677C149.162 23.8952 144.341 51.4819 129.395 71.8095C122.201 81.592 113.078 89.8115 102.934 96.4775C92.5821 103.275 80.0748 110.139 67.4447 110.883C58.6338 111.41 44.3587 106.825 46.2684 95.4418C47.9417 85.424 59.8344 76.5548 69.7514 76.6301C80.85 76.7148 88.413 86.9492 89.7743 97.0895C91.4004 109.198 86.3332 122.002 80.4057 132.35C67.4258 155.003 44.1697 171.536 18.2949 175.801C15.8275 176.206 14.7498 172.468 17.255 172.026C36.0017 168.759 53.1034 159.315 65.9604 145.343C72.5119 138.225 77.8816 129.939 81.5591 120.995C85.766 110.751 89.1031 97.7862 82.4666 87.8249C75.14 76.8278 61.7914 79.4359 54.011 88.4274C49.4732 93.6718 47.7715 100.187 54.5309 104.546C60.0141 108.087 67.3407 107.776 73.4478 106.307C93.0075 101.59 112.473 87.5801 124.819 71.9884C140.295 52.4423 146.544 25.251 136.05 1.96701C135.36 0.469979 137.563 -0.838744 138.272 0.6677Z"
                  fill="#FFC514"
                />
                <path
                  d="M34.6213 154.843C31.3504 158.901 27.4365 162.516 23.8158 166.263C22.1046 168.034 20.3935 169.813 18.673 171.583C17.8788 172.402 13.2276 176.206 13.4923 177.317C13.6247 177.891 19.7696 179.049 20.5637 179.266C22.9177 179.916 25.2716 180.565 27.6351 181.215C32.2296 182.486 38.0814 183.126 42.0141 185.894C43.4227 186.883 42.9028 188.983 41.1444 189.096C37.8829 189.312 34.8199 188.022 31.7002 187.137C28.1739 186.139 24.6477 185.132 21.1215 184.134C17.8599 183.202 9.83374 182.618 8.70875 178.513C7.63103 174.596 14.2959 170.547 16.6215 168.25C21.8399 163.091 26.8504 157.432 32.5132 152.771C34.0069 151.529 35.8125 153.365 34.6213 154.843Z"
                  fill="#FFC514"
                />
                <path
                  d="M35.3044 156.076C31.0125 159.682 25.6428 162.196 20.9537 165.284C15.5179 168.872 10.1482 172.647 5.2795 176.978C4.94862 175.735 4.61774 174.483 4.28686 173.24C10.1198 174.982 16.0189 176.488 21.9936 177.665C27.7982 178.814 34.4158 178.654 39.9462 180.659C41.5533 181.243 42.026 184.058 39.9462 184.397C34.4063 185.301 27.8928 183.588 22.438 182.552C15.8771 181.3 9.44858 179.605 3.0957 177.552C1.1766 176.931 0.978069 174.568 2.55684 173.466C7.82255 169.804 12.9559 166 18.3918 162.573C23.2793 159.494 28.6018 155.775 34.1795 154.155C35.2383 153.864 36.2025 155.323 35.3044 156.076Z"
                  fill="#FFC514"
                />
                <path
                  d="M40.1063 155.464C27.8449 163.194 15.5362 170.858 3.35981 178.72C3.18019 177.355 3.00057 175.999 2.82095 174.634C9.14547 177.185 15.4795 179.68 21.9741 181.77C27.9583 183.691 34.6988 184.614 40.3238 187.391C42.1011 188.267 41.1935 191.016 39.3406 191.007C32.8459 190.988 25.9542 188.126 19.866 186.083C13.4942 183.945 7.19801 181.545 1.10037 178.729C-0.46894 178.004 -0.260959 175.651 1.10037 174.869C13.6549 167.629 26.0865 160.191 38.5559 152.809C40.2671 151.783 41.7891 154.41 40.1063 155.464Z"
                  fill="#FFC514"
                />
              </svg>
            </div>
          </div>

          {/* Right Column: Rating & Experience */}
          <div className="hero-right-col">
            <div className="hero-experience-badge">
              <div className="hero-stars" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    xmlns="http://www.w3.org/2000/svg"
                    width="23"
                    height="22"
                    viewBox="0 0 23 22"
                    fill="none"
                  >
                    <path
                      d="M22.5237 13.4953C22.3405 14.0574 21.8544 14.4661 21.2687 14.5514L15.3357 15.4135L12.6846 20.7703C12.1597 21.8294 10.4247 21.8294 9.8998 20.7703L7.24868 15.4135L1.32977 14.5514C0.745745 14.4661 0.259651 14.056 0.0764127 13.4936C-0.106826 12.933 0.0454362 12.3163 0.469339 11.9033L4.76222 7.71913L3.74952 1.8157C3.65016 1.23334 3.88939 0.643124 4.36762 0.295233C4.84752 -0.0509892 5.48278 -0.0962658 6.00461 0.178711L11.2916 2.9666L16.5941 0.178711C16.8209 0.0590935 17.0694 0 17.3163 0C17.6377 0 17.9592 0.101032 18.2311 0.294992C18.7095 0.644552 18.9485 1.23311 18.8492 1.81547L17.8381 7.71889L22.131 11.9031C22.5549 12.3149 22.7069 12.933 22.5237 13.4953Z"
                      fill="#FFC514"
                    />
                  </svg>
                ))}
              </div>
              <div className="hero-exp-years">10 Years</div>
              <div className="hero-exp-label">Experience</div>
            </div>
          </div>

          {/* Bottom Right Dot Grid Pattern */}
          <div className="hero-dot-pattern dot-bottom-right" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100"
              height="45"
              viewBox="0 0 100 45"
              fill="none"
            >
              <circle
                cx="21.5"
                cy="42.5"
                r="2.5"
                transform="rotate(-90 21.5 42.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="21.5"
                cy="22.5"
                r="2.5"
                transform="rotate(-90 21.5 22.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="21.5"
                cy="2.5"
                r="2.5"
                transform="rotate(-90 21.5 2.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="42.5"
                r="2.5"
                transform="rotate(-90 2.5 42.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="22.5"
                r="2.5"
                transform="rotate(-90 2.5 22.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="2.5"
                cy="2.5"
                r="2.5"
                transform="rotate(-90 2.5 2.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="40.5"
                cy="42.5"
                r="2.5"
                transform="rotate(-90 40.5 42.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="40.5"
                cy="22.5"
                r="2.5"
                transform="rotate(-90 40.5 22.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="40.5"
                cy="2.5"
                r="2.5"
                transform="rotate(-90 40.5 2.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="59.5"
                cy="42.5"
                r="2.5"
                transform="rotate(-90 59.5 42.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="59.5"
                cy="22.5"
                r="2.5"
                transform="rotate(-90 59.5 22.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="59.5"
                cy="2.5"
                r="2.5"
                transform="rotate(-90 59.5 2.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="78.5"
                cy="42.5"
                r="2.5"
                transform="rotate(-90 78.5 42.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="78.5"
                cy="22.5"
                r="2.5"
                transform="rotate(-90 78.5 22.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="78.5"
                cy="2.5"
                r="2.5"
                transform="rotate(-90 78.5 2.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="97.5"
                cy="42.5"
                r="2.5"
                transform="rotate(-90 97.5 42.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="97.5"
                cy="22.5"
                r="2.5"
                transform="rotate(-90 97.5 22.5)"
                fill="black"
                fillOpacity="0.2"
              />
              <circle
                cx="97.5"
                cy="2.5"
                r="2.5"
                transform="rotate(-90 97.5 2.5)"
                fill="black"
                fillOpacity="0.2"
              />
            </svg>
          </div>
        </div>

        <p className="trust-line">
          <span className="trust-line-track">
            <span className="trust-line-set">
              Trusted by 550+ clients worldwide <span>✦</span> Featured creative
              partner on Shark Tank ventures <span>✦</span> Strategy-led design
            </span>
            <span className="trust-line-set" aria-hidden="true">
              Trusted by 550+ clients worldwide <span>✦</span> Featured creative
              partner on Shark Tank ventures <span>✦</span> Strategy-led design
            </span>
          </span>
        </p>
      </section>

      <section className="about section-pad" id="about">
        <p className="section-label">01 — About us</p>
        <div className="about-grid">
          <div className="about-image">
            <Image
              unoptimized
              src="/assets/About Us.png"
              fill
              sizes="(max-width: 800px) 100vw, 42vw"
              alt="Wellonik creative work and studio culture"
            />
          </div>
          <div>
            <h2>
              Creativity meets <em>purpose.</em>
            </h2>
            <p className="large-copy">
              We’re a passionate collective of designers, strategists and brand
              thinkers transforming ambitious ideas into unforgettable visual
              identities.
            </p>
            <p>
              We partner with founders, growing businesses and established
              enterprises who know design isn’t decoration — it’s strategy.
              Every project is guided by research, refined through collaboration
              and delivered with precision.
            </p>
            <ul className="check-list">
              <li>
                <strong>Dedicated design team</strong>
                <p>
                  Experienced specialists focused on your brand’s unique goals
                  and visual identity.
                </p>
              </li>
              <li>
                <strong>Strategy-first approach</strong>
                <p>
                  Deep market research and audience insights guiding every
                  design decision.
                </p>
              </li>
              <li>
                <strong>Unlimited refinements</strong>
                <p>
                  Iterative design process ensuring the final output exceeds
                  expectations.
                </p>
              </li>
              <li>
                <strong>End-to-end creative capability</strong>
                <p>
                  From initial branding concepts to full digital rollouts and
                  collateral.
                </p>
              </li>
              <li>
                <strong>Global, cross-industry experience</strong>
                <p>Trusted by 550+ clients across diverse sectors worldwide.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <p className="section-label light">02 — Our services</p>
        <div className="section-intro">
          <h2>
            A complete creative ecosystem, <em>under one roof.</em>
          </h2>
          <p>One team. Every discipline. No juggling multiple vendors.</p>
        </div>
        <div className="service-list">
          {services.map(([n, title, copy, href]) => (
            <a className="service-card" href={href} key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
      </section>

      <section className="work section-pad" id="work">
        <p className="section-label">03 — Recent work</p>
        <div className="section-intro">
          <h2>
            Made to be <em>remembered.</em>
          </h2>
          <p>
            A selection of identities and digital experiences built for distinct
            market positions.
          </p>
        </div>
        <div className="work-grid">
          {workItems.map(([src, title, tag], i) => (
            <figure key={src} className={i % 2 !== 0 ? "offset" : ""}>
              <div>
                <Image
                  unoptimized
                  src={src}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                  alt={title}
                />
              </div>
              <figcaption>
                <h3>{title}</h3>
                <span>{tag}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <a
          className="button outline"
          href="https://www.behance.net/wellonikdesign2021"
          target="_blank"
          rel="noreferrer"
        >
          View the full portfolio <span>↗</span>
        </a>
      </section>

      <section className="case-study-home section-pad" id="case-study">
        <p className="section-label">04 — Case studies</p>
        <h2>
          Brands we&rsquo;ve <em>transformed.</em>
        </h2>
        <div className="case-study-home-grid">
          {caseStudies.map((study) => (
            <a className="case-study-feature" href={study.href} key={study.href}>
              <Image
                unoptimized
                src={study.image}
                width={1920}
                height={1080}
                alt={`${study.client} logo before and after`}
              />
              <div className="case-study-feature-body">
                <small>{study.service}</small>
                <h3>{study.client}</h3>
                <p>{study.summary}</p>
                <span>
                  Read case study <b aria-hidden="true">↗</b>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="process section-pad" id="process">
        <p className="section-label light">05 — Our process</p>
        <div className="section-intro">
          <h2>
            How we bring your <em>vision to life.</em>
          </h2>
          <p>
            Clear thinking, close collaboration and no mystery between brief and
            launch.
          </p>
        </div>
        <div className="process-grid">
          {process.map(([n, title, copy]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why section-pad">
        <p className="section-label">06 — Why Wellonik</p>
        <div className="why-grid">
          <h2>
            Global standard.
            <br />
            <em>Personal attention.</em>
          </h2>
          <div className="reasons">
            {whyPoints.map(([title, copy], i) => (
              <div key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="contact section-pad" id="contact">
        <p className="section-label">08 — Let’s talk</p>
        <div className="contact-grid">
          <div>
            <h2>
              Ready to build a brand that <em>commands respect?</em>
            </h2>
            <p>
              Whether you need one standout asset or a complete brand
              transformation, we’re ready to deliver.
            </p>
            <div className="contact-details">
              <a href="mailto:contact@wellonikdesignstudio.com">
                <small>Email</small>contact@wellonikdesignstudio.com
              </a>
              <a href="tel:+917575002031">
                <small>Phone</small>+91 7575 00 2031
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
