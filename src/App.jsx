import Nav from './components/Nav.jsx';
import ThemedSection from './components/ThemedSection.jsx';
import Benefits from './sections/Benefits.jsx';
import Hero from './sections/Hero.jsx';
import Steps from './sections/Steps.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#co-zrobic">
        Przejdź do: co zrobić
      </a>
      <Nav />
      <main>
        <ThemedSection theme="green" labelledBy="dlaczego-title">
          <Benefits />
        </ThemedSection>
        <ThemedSection id="objawy" theme="purple" className="section--hero" labelledBy="hero-title">
          <Hero />
        </ThemedSection>
        <ThemedSection id="co-zrobic" theme="pink" labelledBy="co-zrobic-title">
          <Steps />
        </ThemedSection>
      </main>
    </>
  );
}
