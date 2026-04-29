import Header from './components/Header';
import Section from './components/Section';
import CoreConcepts from './components/CoreConcepts';
import Examples from './components/Examples';

export default function App() {
  return (
    <>
      <Header />

      <Section id="core-concepts" title="Core Concepts">
        <CoreConcepts />
      </Section>

      {/* Examples is now its own component */}
      <Section id="examples" title="Examples">
        <Examples />
      </Section>
    </>
  );
}