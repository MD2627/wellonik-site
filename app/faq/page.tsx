import type { Metadata } from "next";
import Image from "next/image";
import { FaqAccordion } from "../components/FaqAccordion";
import { Footer } from "../components/Footer";
import { MobileNav } from "../components/MobileNav";

export const metadata: Metadata = {
  title: "FAQ — Wellonik Design Studio",
  description: "Frequently asked questions about Wellonik Design Studio services, process, timelines, pricing and collaboration.",
};

const faqs = [
  {
    q: "What services does Wellonik Design Studio offer?",
    a: "We offer end-to-end creative services including brand identity & graphic design, web design, UI/UX design, social media design, digital marketing, and SEO. Whether you need one standout asset or a complete brand transformation, we can help.",
  },
  {
    q: "Do I need to hire multiple agencies for branding, web, and marketing?",
    a: "No. Wellonik is built as a one-stop creative partner — one team handles your brand identity, website, digital experience, and marketing so you don't have to coordinate across multiple vendors.",
  },
  {
    q: "How does the project process work?",
    a: "Every project follows four stages: Research & Discovery (understanding your industry, audience, and goals), Strategic Planning (aligning creative direction with business objectives), Design & Refinement (collaborative design and iteration), and Delivery & Growth (launch-ready assets plus ongoing partnership).",
  },
  {
    q: "How long does a typical project take?",
    a: 'Timelines vary by project scope. A logo or brand identity project typically takes [Insert timeframe, e.g., "2–4 weeks"], while a full website or complete brand ecosystem can take [Insert timeframe, e.g., "4–8 weeks"]. We\'ll provide a specific timeline after understanding your project scope during the consultation',
  },
  {
    q: "How much do your services cost?",
    a: 'Pricing depends on project scope, complexity, and deliverables. We provide custom quotes after a free consultation to understand your specific needs. [Optional: Insert starting price ranges per service if you want to publish them.]',
  },
  {
    q: "Do you offer unlimited revisions?",
    a: "Yes, we follow an iterative design process with unlimited refinements until the final output meets your expectations, within the agreed project scope.",
  },
  {
    q: "Who owns the final designs and files?",
    a: "Once a project is completed and paid in full, you receive full ownership of the final approved deliverables and source files, as outlined in your project agreement.",
  },
  {
    q: "Do you work with businesses outside India?",
    a: "Yes. We work with founders, growing businesses, and enterprises across global markets. We're happy to coordinate across time zones for calls, feedback, and delivery.",
  },
  {
    q: "How do we get started?",
    a: "Simply book a free strategy call through our contact form, email, or WhatsApp. We'll discuss your goals, timeline, and budget, then propose the right approach for your project.",
  },
  {
    q: "What is your payment structure?",
    a: 'We typically work on a [Insert structure, e.g., "50% upfront, 50% on delivery"] basis for most projects. Payment terms will be confirmed in your project proposal/agreement before work begins.',
  },
  {
    q: "Can you work with our existing brand guidelines, or do we need a full rebrand?",
    a: "Both — we can design within your existing brand system, refresh specific elements, or build a brand from the ground up, depending on what your business needs.",
  },
  {
    q: "Do you provide ongoing support after launch/delivery?",
    a: "Yes. We aim to be a long-term creative partner, not a one-off vendor. We offer ongoing support, updates, and continued collaboration as your brand grows — details depend on the service and package selected.",
  },
  {
    q: "What industries do you work with?",
    a: "We've worked across diverse sectors with 550+ clients worldwide, including startups, e-commerce brands, and established enterprises. Our strategy-first approach adapts to any industry.",
  },
  {
    q: "How do we communicate during the project?",
    a: "We maintain clear, consistent communication via email, calls, and WhatsApp, with defined milestones so you always know your project status.",
  },
  {
    q: "What if I'm not satisfied with the final result?",
    a: "Our unlimited refinement process is designed to prevent this — we collaborate closely throughout to ensure the work aligns with your vision before final delivery.",
  },
] as const;

export default function FaqPage() {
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
        <a className="button header-cta" href="/#contact">Start a project <span>↗</span></a>
        <MobileNav />
      </header>

      <section className="legal-page section-pad">
        <div className="legal-intro">
          <p className="section-label">FAQ</p>
          <h1>Frequently asked <em>questions.</em></h1>
          <p>Clear answers about our services, process, timelines and how we work with clients worldwide.</p>
        </div>
        <FaqAccordion items={faqs} />
      </section>

      <Footer />
    </main>
  );
}
