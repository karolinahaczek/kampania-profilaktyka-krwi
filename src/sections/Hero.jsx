import {
  SYMPTOMS,
  SymptomToggle,
  Verdict,
  pad,
  useSymptomChecker,
} from '../components/SymptomChecker.jsx';

/* Opening screen: the symptom survey — heading, the 12 symptoms in a grid, live verdict underneath */
export default function Hero() {
  const s = useSymptomChecker();
  return (
    <div className="hero hq screen">
      <h1 id="hero-title" className="hq-title t-grotesk">
        <span className="hq-title__big">Jakie znaki</span>
        <span className="hq-title__small">daje Ci organizm?</span>
      </h1>
      <div className="checker hq-panel__box">
        <ul className="checker__list hq-panel__list">
          {SYMPTOMS.map((symptom, i) => (
            <li key={symptom}>
              <SymptomToggle label={symptom} pressed={s.checked.has(i)} onClick={() => s.toggle(i)} />
            </li>
          ))}
        </ul>
        <div className="hq-panel__foot">
          <span className="hq-count" aria-label={`Zaznaczono ${s.count} z ${s.total}`}>
            {pad(s.count)}
          </span>
          <Verdict count={s.count} verdict={s.verdict} />
          <div className="hq-actions">
            <a className="btn" href="#co-zrobic">
              Co mam zrobić?
            </a>
            <a className="btn btn--ghost" href="#dlaczego">
              Zalety badania krwi
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
