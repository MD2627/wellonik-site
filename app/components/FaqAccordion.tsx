"use client";

import { useState } from "react";

export type FaqItem = {
  q: string;
  a: string;
};

function PlusIcon() {
  return (
    <svg className="faq-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg className="faq-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const triggerId = `faq-trigger-${index}`;

        return (
          <article key={item.q} className={isOpen ? "is-open" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <button
                  type="button"
                  id={triggerId}
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="faq-question">{item.q}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    {isOpen ? <MinusIcon /> : <PlusIcon />}
                  </span>
                </button>
              </h2>
              <div
                id={panelId}
                className={`faq-panel${isOpen ? " is-open" : ""}`}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
              >
                <div className="faq-panel-inner">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
