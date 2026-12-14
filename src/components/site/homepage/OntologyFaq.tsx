"use client";

import { useId, useState } from "react";

import { cx } from "./ui";
import s from "./Ontology.module.css";

/** "How does Pulse make these connections?" disclosure card (Figma 23538:140990), open by default. */
export function OntologyFaq({ question, answers }: { question: string; answers: string[] }) {
  const [open, setOpen] = useState(true);
  const id = useId();
  const panelId = `${id}-panel`;

  return (
    <div className={cx(s.faq, open && s.faqOpen)}>
      <h3 className={s.faqHeading}>
        <button
          type="button"
          className={s.faqToggle}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={s.faqIcon}>
            <img src="/assets/home/ontology/help-circle.svg" alt="" width={24} height={24} />
          </span>
          <span className={s.faqQuestion}>{question}</span>
          <img
            className={s.faqChevron}
            src="/assets/home/ontology/chevron-up.svg"
            alt=""
            width={20}
            height={20}
          />
        </button>
      </h3>
      <div id={panelId} className={s.faqPanel} role="region" aria-label={question} inert={!open}>
        <div className={s.faqPanelInner}>
          <div className={s.faqBody}>
            {answers.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
