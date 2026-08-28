import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import { processStages } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function ProcessPage() {
  usePageTitle('Process', 'A five-stage, human-centred process for design-led, developer-built websites — from first conversation to launch.');
  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> How it works</p>
        <h1>A considered<br />process, without<br /><em>the theatre.</em></h1>
        <p className="page-intro">No rigid frameworks or buzzword-heavy methodologies. Just a clear, human-centred path from the first conversation to launch day.</p>
      </section>

      <section className="process-section section-pad">
        <SectionHeading number="04" label="How it works" intro="Five stages, one shared goal." />
        <div className="process-grid">
          {processStages.map((stage) => (
            <div className="process-step" key={stage.number}>
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> Next</p>
          <h2>Ready to<br />begin?</h2>
          <Link className="button button-light" to="/contact">Start a conversation <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
