import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function AboutPage() {
  usePageTitle('About', 'Meet Zaw Min Oo, the designer and developer behind TheNiche, an independent web studio based in Yangon.');
  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> About</p>
        <h1>A small studio<br />with a personal<br /><em>point of view.</em></h1>
        <p className="page-intro">There is no big agency behind TheNiche. Just me, a deep respect for the craft, and a belief that the best digital work sits somewhere between useful and beautiful.</p>
      </section>

      <section className="about-section section-pad">
        <SectionHeading number="05" label="About" intro="A small studio with a personal point of view." />
        <div className="about-grid">
          <div className="portrait-wrap">
            <img src="/zawminoo.jpg" alt="Zaw Min Oo in a cream shirt and glasses" />
            <span className="portrait-note">Zaw Min Oo<br /><small>Designer / Developer</small></span>
          </div>
          <div className="about-copy">
            <p className="large-copy">I'm Zaw Min Oo, a designer and developer from Yangon, currently working out of Bangkok. I work with founders, teams, and good people to make the internet a little more thoughtful.</p>
            <p>There is no big agency behind TheNiche. Just me, a deep respect for the craft, and a belief that the best digital work sits somewhere between useful and beautiful.</p>
            <p>My work spans web design, development, brand direction, and digital strategy. I believe in clarity over cleverness, in details that respect people's time, and in building things that last beyond the launch. Whether you're starting from scratch or refining something that already exists, the goal is the same: to make something useful, honest, and quietly confident.</p>
            <Link className="text-link" to="/contact">Get in touch <ArrowDownRight size={17} /></Link>
            <div className="about-meta">
              <div><span>Based in</span><strong>Yangon · currently Bangkok</strong></div>
              <div><span>Working with</span><strong>People everywhere</strong></div>
              <div><span>Currently</span><strong>Taking on new work</strong></div>
              <div><span>Disciplines</span><strong>Design, Dev, Brand, Strategy</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> Next</p>
          <h2>Let's make<br />something good.</h2>
          <Link className="button button-light" to="/contact">Start a conversation <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
