import { useState } from 'react';
import { SYMPTOMS, SYMPTOM_VERDICTS } from '../content.js';

/** State of the symptom survey: which symptoms are ticked and the matching verdict. */
export function useSymptomChecker() {
  const [checked, setChecked] = useState(() => new Set());
  const count = checked.size;
  const verdict = SYMPTOM_VERDICTS.filter((v) => count >= v.min).at(-1);

  const toggle = (i) =>
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return { checked, count, verdict, toggle, total: SYMPTOMS.length };
}

export function SymptomToggle({ label, pressed, onClick, className = '' }) {
  return (
    <button type="button" className={`checker__item ${className}`} aria-pressed={pressed} onClick={onClick}>
      <span className="checker__box" aria-hidden="true" />
      {label}
    </button>
  );
}

export function Verdict({ count, verdict, className = '' }) {
  return (
    <div className={`checker__verdict checker__verdict--${Math.min(count, 3)} ${className}`} aria-live="polite">
      {verdict.title && <p className="checker__verdict-title">{verdict.title}</p>}
      <p>{verdict.text}</p>
    </div>
  );
}

export const pad = (n) => String(n).padStart(2, '0');

export { SYMPTOMS };
