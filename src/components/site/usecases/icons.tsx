/** Small inline icons for the use-case pages (drawn from the design's icon set, sized by CSS). */

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M7.967.821a.5.5 0 0 0-.934 0l-.589 1.532c-.15.39-.198.503-.262.594a.83.83 0 0 1-.236.235c-.09.065-.203.112-.594.262L3.82 4.033a.5.5 0 0 0 0 .934l1.532.589c.39.15.504.198.594.262a.83.83 0 0 1 .236.236c.064.09.112.203.262.594l.589 1.532a.5.5 0 0 0 .934 0l.589-1.532c.15-.39.198-.504.262-.594a.83.83 0 0 1 .236-.236c.09-.064.203-.112.594-.262l1.532-.589a.5.5 0 0 0 0-.934l-1.532-.589c-.39-.15-.504-.198-.594-.262a.83.83 0 0 1-.236-.236c-.064-.09-.112-.203-.262-.594L7.967.821ZM3.697 6.276a.5.5 0 0 0-.894 0l-.392.785c-.141.282-.184.364-.237.431a.75.75 0 0 1-.181.182c-.068.052-.15.095-.432.236l-.784.393a.5.5 0 0 0 0 .894l.784.393c.283.141.364.184.432.236a.75.75 0 0 1 .181.182c.053.067.096.149.237.431l.392.785a.5.5 0 0 0 .894 0l.393-.785c.141-.282.184-.364.236-.431a.75.75 0 0 1 .182-.182c.068-.052.149-.095.431-.236l.785-.393a.5.5 0 0 0 0-.894l-.785-.393c-.282-.141-.363-.184-.431-.236a.75.75 0 0 1-.182-.182c-.052-.067-.095-.149-.236-.431l-.393-.785Z" />
    </svg>
  );
}

export function ArrowLeft({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M15.833 10H4.167M10 15.833 4.167 10 10 4.167"
        stroke="currentColor"
        strokeWidth="1.667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.167 10h11.666M10 15.833 15.833 10 10 4.167"
        stroke="currentColor"
        strokeWidth="1.667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExternalLink({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M7.5 1.5h3v3m0-3-4 4M5 2.5H3.9c-.84 0-1.26 0-1.581.163a1.5 1.5 0 0 0-.656.656C1.5 3.64 1.5 4.06 1.5 4.9v3.2c0 .84 0 1.26.163 1.581a1.5 1.5 0 0 0 .656.655c.321.164.741.164 1.581.164h3.2c.84 0 1.26 0 1.581-.164a1.5 1.5 0 0 0 .655-.655C9.5 9.36 9.5 8.94 9.5 8.1V7"
        stroke="currentColor"
        strokeWidth=".96"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Filled green circle with a white check (the "outcome" marker). */
export function CheckCircle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="9" fill="#17B26A" />
      <path d="m13.2 5.85-5.77 5.78L4.8 9" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
