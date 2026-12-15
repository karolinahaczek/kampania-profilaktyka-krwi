import Reveal from '../components/Reveal.jsx';
import StepCard from '../components/StepCard.jsx';
import { STEPS } from '../content.js';

export default function Steps() {
  return (
    <div className="container steps">
      <header className="section-head">
        <h2 id="co-zrobic-title" className="section-title">
          <Reveal as="span" lines={[['Wykonanie', 't-grotesk'], ['morfologii', 't-grotesk']]} />
        </h2>
      </header>

      <div className="steps__panel">
        <ol className="steps__list">
          {STEPS.map((step, i) => (
            <StepCard key={step.title} index={i} title={step.title} text={step.text} />
          ))}
        </ol>

        <div className="steps__aside">
          <div className="infobox">
            <p>
              Badania można również wykonać prywatnie, bez wizyty u lekarza. Z wynikami i tak warto potem udać się do
              specjalisty.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
