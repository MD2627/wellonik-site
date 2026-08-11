import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../../components/Footer";
import { MobileNav } from "../../components/MobileNav";

export const metadata: Metadata = {
  title: "Digital Marketing Services — Wellonik Design Studio",
  description: "Data-led digital marketing campaigns that build reach, generate qualified demand and turn attention into measurable growth.",
};

const capabilities = [
  ["01", "Campaign strategy", "Clear objectives, audience segments, channel roles and a practical roadmap tied to business outcomes."],
  ["02", "Paid social", "Targeted campaigns across Meta and social platforms, with creative testing and continuous optimisation."],
  ["03", "Search advertising", "Intent-led search campaigns designed to capture demand and convert high-value prospects efficiently."],
  ["04", "Content strategy", "Content pillars, campaign concepts and publishing plans that build authority and consistent engagement."],
  ["05", "Creative production", "Performance-minded ad creative, landing visuals and campaign assets made to earn attention."],
  ["06", "Analytics & reporting", "Transparent dashboards, actionable insights and a clear view of what to scale, refine or stop."],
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
        <a href="/" aria-label="Wellonik Design Studio home"><Image unoptimized src="/assets/logo.svg" width={291} height={75} alt="Wellonik Design Studio" priority /></a>
        <nav aria-label="Main navigation"><a href="/#services">Services</a><a href="/#process">Process</a><a href="/#work">Work</a><a href="/#about">About</a></nav>
        <a className="button header-cta" href="/#contact">Start a project <span>↗</span></a>
        <MobileNav />
      </header>

      <section className="service-hero marketing-hero">
        <div className="service-hero-copy">
          <a className="back-link" href="/#services">← All services</a>
          <p className="eyebrow"><span /> Digital marketing</p>
          <h1>Turn attention<br/>into <em>action.</em><br/>Action into growth.</h1>
          <p className="lede">We combine strategy, creative and data to reach the right audience, create qualified demand and produce measurable momentum for your business.</p>
          <a className="button dark" href="/#contact">Plan your growth <span>↗</span></a>
        </div>
        <div className="marketing-dashboard" aria-label="Digital marketing campaign performance illustration">
          <div className="dashboard-top"><span>Live campaign</span><b>Growth overview</b><i>↗ 28.4%</i></div>
          <div className="metric metric-one"><small>Qualified reach</small><strong>248K</strong><span>+34% this month</span></div>
          <div className="metric metric-two"><small>Conversions</small><strong>1,842</strong><span>+21% this month</span></div>
          <div className="chart-card"><small>Campaign momentum</small><div className="chart-bars">{[34,48,42,66,60,82,96].map((height,i)=><i key={i} style={{height:`${height}%`}} />)}</div><div className="chart-labels"><span>Reach</span><span>Engage</span><span>Convert</span><span>Retain</span></div></div>
          <div className="campaign-creative"><Image unoptimized src="/assets/work-social.png" fill sizes="28vw" alt="Digital campaign creative by Wellonik" priority /></div>
          <div className="growth-stamp">Data<br/>× Creative<br/>× Growth</div>
        </div>
      </section>

      <section className="identity-intro section-pad">
        <p className="section-label">01 — Marketing with intent</p>
        <div className="identity-intro-grid">
          <h2>More than clicks.<br/><em>Meaningful growth.</em></h2>
          <div><p className="large-copy">Good marketing does not simply make noise. It creates a clear path from first impression to lasting customer value.</p><p>We connect audience insight, persuasive creative, paid distribution and continuous optimisation. Every campaign has a purpose, every channel has a role and every decision is tied to evidence.</p></div>
        </div>
      </section>

      <section className="marketing-funnel-section section-pad">
        <p className="section-label light">02 — The growth engine</p>
        <div className="section-intro"><h2>A connected journey from <em>reach to revenue.</em></h2><p>Each stage feeds the next, creating a repeatable system that gets smarter over time.</p></div>
        <div className="growth-funnel" aria-label="Digital marketing growth funnel infographic">
          <div className="funnel-step"><span>01</span><strong>Reach</strong><small>Find the right audience</small></div>
          <div className="funnel-step"><span>02</span><strong>Engage</strong><small>Earn attention with relevance</small></div>
          <div className="funnel-step"><span>03</span><strong>Convert</strong><small>Turn intent into action</small></div>
          <div className="funnel-step"><span>04</span><strong>Retain</strong><small>Grow customer value</small></div>
          <div className="funnel-output"><small>Compounding outcome</small><strong>Sustainable<br/>growth</strong></div>
        </div>
      </section>

      <section className="deliverables section-pad">
        <p className="section-label">03 — What we deliver</p>
        <div className="section-intro"><h2>Every capability needed to <em>move the numbers.</em></h2><p>Build a focused campaign or an always-on growth programme with one strategy and creative team.</p></div>
        <div className="deliverable-grid">{capabilities.map(([n,title,copy])=><article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section className="brand-process section-pad">
        <p className="section-label light">04 — How it works</p>
        <h2>From opportunity to <em>optimisation.</em></h2>
        <div className="brand-process-track">{stages.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div>
      </section>

      <section className="service-cta section-pad">
        <p className="section-label">05 — Start growing</p>
        <div><h2>Ready to turn your marketing into a <em>growth engine?</em></h2><a className="button dark" href="/#contact">Book a free consultation <span>↗</span></a></div>
      </section>

      <Footer />
    </main>
  );
}
