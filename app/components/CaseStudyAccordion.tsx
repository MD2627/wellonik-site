"use client";

import { useState, type ReactNode } from "react";

export type CaseStudyItem = {
  title: string;
  content: ReactNode;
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

export function CaseStudyAccordion({ items }: { items: readonly CaseStudyItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="case-accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `case-study-panel-${index}`;
        const triggerId = `case-study-trigger-${index}`;

        return (
          <article key={item.title} className={isOpen ? "is-open" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>
                <button
                  type="button"
                  id={triggerId}
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="faq-question">{item.title}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    {isOpen ? <MinusIcon /> : <PlusIcon />}
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                className={`faq-panel${isOpen ? " is-open" : ""}`}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!isOpen}
              >
                <div className="case-accordion-inner">{item.content}</div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
