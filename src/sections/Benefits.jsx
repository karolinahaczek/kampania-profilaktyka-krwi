import Reveal from '../components/Reveal.jsx';
import StepCard from '../components/StepCard.jsx';
import { REASONS } from '../content.js';

export default function Benefits() {
  return (
    <div className="benefits-intro screen" id="dlaczego">
      <div className="container">
        <header className="section-head">
          <h2 id="dlaczego-title" className="section-title">
            <Reveal as="span" lines={[['Zalety', 't-grotesk'], ['badania krwi', 't-grotesk']]} />
          </h2>
        </header>

        <div className="steps__panel">
          <ol className="steps__list">
            {REASONS.map((reason, i) => (
              <StepCard key={reason.title} index={i} title={reason.title} text={reason.text} numbered={false} />
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
