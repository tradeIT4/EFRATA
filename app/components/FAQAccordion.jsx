"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageToggle";
import { tradeFaqsAm } from "../content";

export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const language = useLanguage();
  const localizedItems = language === "am" ? tradeFaqsAm : items;

  return (
    <div className="faq-list">
      {localizedItems.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <article className={`faq-item ${isOpen ? "is-open" : ""}`} key={question}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
              >
                <span>{question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-answer-wrap" id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p>{answer}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
