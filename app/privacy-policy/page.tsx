import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "../components/Footer";
import { MobileNav } from "../components/MobileNav";

export const metadata: Metadata = {
  title: "Privacy Policy — Wellonik Design Studio",
  description: "How Wellonik Design Studio collects, uses, discloses and protects information when you visit our site or engage our services.",
};

export default function PrivacyPolicyPage() {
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
        <p className="section-label">Privacy</p>
        <div className="legal-intro">
          <h1>Privacy <em>Policy.</em></h1>
          <p className="legal-updated">Last updated: 12 August 2026</p>
          <p>
            Wellonik Design Studio (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) operates the website wellonikdesignstudio.netlify.app (the &quot;Site&quot;).
            This Privacy Policy explains how we collect, use, disclose and protect information when you visit our Site, contact us, or engage our services.
          </p>
          <p>By using the Site, you agree to the collection and use of information in accordance with this policy.</p>
        </div>

        <div className="legal-content">
          <article>
            <h2>1. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <h3>Information you provide directly</h3>
            <ul>
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number / WhatsApp number</li>
              <li>Project details or messages submitted through our contact form</li>
              <li>Any files, briefs, or materials you share with us during a project</li>
            </ul>
            <h3>Information collected automatically</h3>
            <ul>
              <li>IP address and approximate location</li>
              <li>Browser type and device information</li>
              <li>Pages visited, time spent on Site, and referring website</li>
              <li>Cookies and similar tracking technologies (see Section 4)</li>
            </ul>
            <p>We do not knowingly collect sensitive personal information (such as financial account details, government ID numbers, or health data) through this Site.</p>
          </article>

          <article>
            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Respond to inquiries and provide requested quotes or consultations</li>
              <li>Deliver, manage, and communicate about design and marketing projects</li>
              <li>Send project updates, invoices, and related business communications</li>
              <li>Improve our Site, services, and user experience</li>
              <li>Understand how visitors use our Site (analytics)</li>
              <li>Comply with legal obligations</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>
          </article>

          <article>
            <h2>3. Legal Basis for Processing (For Visitors in the EU/UK)</h2>
            <p>Where applicable, we process personal data on the following bases:</p>
            <ul>
              <li><strong>Consent</strong> — when you voluntarily submit the contact form</li>
              <li><strong>Contract</strong> — to perform services you have engaged us for</li>
              <li><strong>Legitimate interest</strong> — to operate, secure, and improve our Site and respond to inquiries</li>
            </ul>
          </article>

          <article>
            <h2>4. Cookies &amp; Tracking Technologies</h2>
            <p>Our Site may use cookies and similar technologies to:</p>
            <ul>
              <li>Remember your preferences</li>
              <li>Analyse Site traffic and usage patterns (e.g., via Google Analytics or similar tools)</li>
              <li>Improve Site performance</li>
            </ul>
            <p>You can disable cookies through your browser settings. Disabling cookies may affect some Site functionality.</p>
          </article>

          <article>
            <h2>5. How We Share Information</h2>
            <p>We may share your information with:</p>
            <ul>
              <li>Service providers who help us operate the Site or deliver services (e.g., hosting, email, analytics, project management tools) — bound by confidentiality obligations</li>
              <li>Legal authorities, if required by law, regulation, or valid legal process</li>
              <li>Business transfers, in the event of a merger, acquisition, or sale of assets — you will be notified of any such change</li>
            </ul>
            <p>We do not share your information with third parties for their own marketing purposes without your consent.</p>
          </article>

          <article>
            <h2>6. Data Retention</h2>
            <p>We retain personal information only as long as necessary to:</p>
            <ul>
              <li>Fulfil the purposes described in this policy</li>
              <li>Maintain business and project records</li>
              <li>Comply with legal, accounting, or reporting requirements</li>
            </ul>
            <p>Contact form submissions and project-related communications are retained for [Insert duration, e.g., "up to 3 years"] unless you request earlier deletion.</p>
          </article>

          <article>
            <h2>7. Data Security</h2>
            <p>
              We take reasonable technical and organisational measures to protect your information from unauthorised access, alteration, disclosure, or destruction.
              However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </article>

          <article>
            <h2>8. Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Object to or restrict certain processing</li>
              <li>Withdraw consent at any time (where processing is based on consent)</li>
              <li>Lodge a complaint with a relevant data protection authority</li>
            </ul>
            <p>To exercise any of these rights, contact us using the details in Section 12.</p>
          </article>

          <article>
            <h2>9. Third-Party Links</h2>
            <p>
              Our Site may contain links to third-party websites (e.g., Instagram, Facebook, LinkedIn, Behance, WhatsApp).
              We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies separately.
            </p>
          </article>

          <article>
            <h2>10. Children&apos;s Privacy</h2>
            <p>
              Our Site and services are not directed at individuals under the age of 18. We do not knowingly collect personal information from children.
              If you believe a child has provided us with personal information, please contact us so we can remove it.
            </p>
          </article>

          <article>
            <h2>11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated &quot;Last updated&quot; date.
              We encourage you to review this policy periodically.
            </p>
          </article>

          <article>
            <h2>12. Contact Us</h2>
            <p>If you have questions about this Privacy Policy or how we handle your information, contact us:</p>
            <p>
              <strong>Wellonik Design Studio</strong><br />
              Email: <a href="mailto:contact@wellonikdesignstudio.com">contact@wellonikdesignstudio.com</a><br />
              Phone: <a href="tel:+917575002031">+91 7575 00 2031</a>
            </p>
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
}
