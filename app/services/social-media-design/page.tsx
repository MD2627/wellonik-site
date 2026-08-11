import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = { title: "Social Media Design Services — Wellonik Design Studio", description: "Strategic social media design that builds a recognisable presence, earns engagement and turns content into community." };

const capabilities=[
  ["01","Social visual direction","A recognisable content style built from your brand, audience and channel behaviour."],
  ["02","Campaign concepts","Creative ideas and repeatable formats that give every campaign a clear hook and identity."],
  ["03","Post & carousel design","Scroll-stopping static posts and educational carousels shaped for clarity and saves."],
  ["04","Stories & short-form covers","Fast, flexible formats for announcements, launches, highlights and video series."],
  ["05","Paid social creative","Performance-minded ad variations built to test messages, visuals and offers quickly."],
  ["06","Content design systems","Templates, rules and reusable components that make consistent publishing easier."],
];
const stages=[["Listen","Audience, platform and content performance review"],["Shape","Visual direction, pillars and recurring formats"],["Create","Campaign-ready content and design variations"],["Evolve","Learn from performance and refresh what works"]];

export default function SocialMediaDesignPage(){return <main>
  <header className="site-header"><a href="/" aria-label="Wellonik Design Studio home"><Image unoptimized src="/assets/logo.svg" width={291} height={75} alt="Wellonik Design Studio" priority/></a><nav aria-label="Main navigation"><a href="/#services">Services</a><a href="/#process">Process</a><a href="/#work">Work</a><a href="/#about">About</a></nav><a className="button header-cta" href="/#contact">Start a project <span>↗</span></a><MobileNav/></header>
  <section className="service-hero social-hero"><div className="service-hero-copy"><a className="back-link" href="/#services">← All services</a><p className="eyebrow"><span/> Social media design</p><h1>Stop the scroll.<br/><em>Start a</em><br/>conversation.</h1><p className="lede">We create distinctive, brand-consistent social content designed to earn attention, communicate clearly and build a community that remembers you.</p><a className="button dark" href="/#contact">Shape your social brand <span>↗</span></a></div>
  <div className="social-wall" aria-label="Social media content grid illustration"><div className="social-post post-a"><Image unoptimized src="/assets/work-social.png" fill sizes="25vw" alt="Social media campaign design" priority/></div><div className="social-post post-b"><Image unoptimized src="/assets/work-logo.png" fill sizes="22vw" alt="Brand-led social media content"/></div><div className="social-post post-c"><Image unoptimized src="/assets/work-ui.png" fill sizes="20vw" alt="Educational social media carousel"/></div><div className="social-stat"><strong>+42%</strong><span>Engagement</span></div><div className="social-stamp">Content<br/>× Clarity<br/>× Community</div></div></section>
  <section className="identity-intro section-pad"><p className="section-label">01 — Content with character</p><div className="identity-intro-grid"><h2>Consistent enough to know.<br/><em>Fresh enough to follow.</em></h2><div><p className="large-copy">Great social design gives every post a purpose—and gives your audience a reason to pause.</p><p>We translate your brand into a flexible content language: recognisable at a glance, adaptable across formats and designed around what people actually watch, save, share and remember.</p></div></div></section>
  <section className="social-engine-section section-pad"><p className="section-label light">02 — The content engine</p><div className="section-intro"><h2>From brand idea to <em>active community.</em></h2><p>A repeatable system that turns strategy into consistent, engaging content.</p></div><div className="social-engine" aria-label="Social media content engine infographic"><div className="engine-core"><small>Brand core</small><strong>Voice + Value</strong></div>{[["01","Pillars","What you talk about"],["02","Formats","How you show it"],["04","Learning","What improves next"],["03","Rhythm","When you appear"]].map(([n,t,c],i)=><div className={`engine-card engine-${i+1}`} key={n}><span>{n}</span><b>{t}</b><small>{c}</small></div>)}</div></section>
  <section className="deliverables section-pad"><p className="section-label">03 — What we create</p><div className="section-intro"><h2>Every format your brand needs to <em>stay visible.</em></h2><p>Campaigns, always-on content and reusable systems—designed as one coherent presence.</p></div><div className="deliverable-grid">{capabilities.map(([n,t,c])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{c}</p></article>)}</div></section>
  <section className="brand-process section-pad"><p className="section-label light">04 — How it works</p><h2>From audience insight to <em>daily relevance.</em></h2><div className="brand-process-track">{stages.map(([t,c],i)=><article key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{c}</p></div></article>)}</div></section>
  <section className="service-cta section-pad"><p className="section-label">05 — Grow your presence</p><div><h2>Ready to make your feed feel <em>unmistakably yours?</em></h2><a className="button dark" href="/#contact">Book a free consultation <span>↗</span></a></div></section>
  <Footer />
  </main>}
