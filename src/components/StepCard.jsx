import { useInView } from '../lib/hooks.js';

/** Cell on a black panel, used by "Zalety badania krwi" (titled, no number) and "Wykonanie morfologii" (numbered, titled). */
export default function StepCard({ index, title, text, numbered = true }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  return (
    <li ref={ref} className={`step ${numbered ? '' : 'step--plain'} ${inView ? 'is-in' : ''}`}>
      {numbered && (
        <span className="step__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
      <div className="step__body">
        {title && <h3 className="step__title">{title}</h3>}
        <p>{text}</p>
      </div>
    </li>
  );
}
