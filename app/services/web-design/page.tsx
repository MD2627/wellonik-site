import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = { title: "Web Design Services — Wellonik Design Studio", description: "Strategic, responsive websites that express your brand, guide visitors clearly and convert attention into action." };

const capabilities = [
  ["01","Website strategy","Audience journeys, competitive review, content priorities and a clear plan before pixels."],
  ["02","UX & information architecture","Simple navigation and purposeful page structures that help visitors find what matters."],
  ["03","Responsive UI design","Distinctive, brand-led interfaces designed to feel effortless across desktop, tablet and mobile."],
  ["04","Conversion design","Focused messaging, persuasive page flow and calls to action designed around real business goals."],
  ["05","Design systems","Reusable components, styles and interaction patterns that keep your website consistent as it grows."],
  ["06","Launch support","Developer-ready files, responsive specifications, quality checks and creative support through launch."],
];
const stages=[["Discover","Goals, audience, content and competitive context"],["Structure","Sitemap, page journeys and conversion flow"],["Design","Responsive interface and interactive prototype"],["Launch","Handoff, quality review and growth support"]];

export default function WebDesignPage(){return <main>
  <header className="site-header"><a href="/" aria-label="Wellonik Design Studio home"><Image unoptimized src="/assets/logo.svg" width={291} height={75} alt="Wellonik Design Studio" priority/></a><nav aria-label="Main navigation"><a href="/#services">Services</a><a href="/#process">Process</a><a href="/#work">Work</a><a href="/#about">About</a></nav><a className="button header-cta" href="/#contact">Start a project <span>↗</span></a><MobileNav/></header>
  <section className="service-hero web-hero">
    <div className="service-hero-copy"><a className="back-link" href="/#services">← All services</a><p className="eyebrow"><span/> Web design</p><h1>Built to engage.<br/><em>Designed to</em><br/>convert.</h1><p className="lede">We create high-impact websites that turn your brand into a clear, intuitive digital experience—and turn visitors into confident customers.</p><a className="button dark" href="/#contact">Design your website <span>↗</span></a></div>
    <div className="web-showcase" aria-label="Responsive website design illustration"><div className="web-window"><div className="browser-bar"><i/><i/><i/><span>yourbrand.com</span></div><div className="web-window-content"><small>Bold ideas. Clear outcomes.</small><strong>A website that works<br/>as hard as your brand.</strong><b>Start exploring ↗</b><div className="web-image"><Image unoptimized src="/assets/work-web.png" fill sizes="42vw" alt="Web design by Wellonik" priority/></div></div></div><div className="mobile-window"><div className="mobile-notch"/><Image unoptimized src="/assets/work-ui.png" fill sizes="18vw" alt="Responsive mobile website design"/></div><div className="web-stamp">Responsive<br/>× Clear<br/>× Effective</div></div>
  </section>
  <section className="identity-intro section-pad"><p className="section-label">01 — Digital experience</p><div className="identity-intro-grid"><h2>Beautiful is good.<br/><em>Useful is better.</em></h2><div><p className="large-copy">Your website should make the right first impression—and make the next step feel obvious.</p><p>We connect brand expression, user behaviour and business goals. The result is a website that feels unmistakably yours, removes friction and gives every page a clear job.</p></div></div></section>
  <section className="web-journey-section section-pad"><p className="section-label light">02 — The website journey</p><div className="section-intro"><h2>Every screen moves visitors <em>forward.</em></h2><p>A connected journey from first impression to meaningful action.</p></div><div className="web-journey" aria-label="Website customer journey infographic">{[["01","Arrive","Immediate relevance"],["02","Explore","Clear information"],["03","Trust","Proof and confidence"],["04","Act","Frictionless conversion"]].map(([n,t,c])=><div key={n}><span>{n}</span><strong>{t}</strong><small>{c}</small><b>→</b></div>)}</div></section>
  <section className="deliverables section-pad"><p className="section-label">03 — What we deliver</p><div className="section-intro"><h2>Everything needed for a website that <em>earns attention.</em></h2><p>From strategic foundations to a complete, scalable interface system.</p></div><div className="deliverable-grid">{capabilities.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></section>
  <section className="brand-process section-pad"><p className="section-label light">04 — How it works</p><h2>From brief to <em>browser.</em></h2><div className="brand-process-track">{stages.map(([t,c],i)=><article key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{c}</p></div></article>)}</div></section>
  <section className="service-cta section-pad"><p className="section-label">05 — Build your website</p><div><h2>Ready for a website that makes your brand <em>feel inevitable?</em></h2><a className="button dark" href="/#contact">Book a free consultation <span>↗</span></a></div></section>
  <Footer />
  </main>}
