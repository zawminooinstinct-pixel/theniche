import { useState, type FormEvent } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { projects, services, processStages, principles, contactEmail, whatsappUrl } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

function HeroVisual() {
  return (
    <div className="hero-visual reveal">
      <div className="hero-card">
        <div className="card-top">
          <span className="window-dots"><i /><i /><i /></span>
          <span>theniche.dev / selected</span>
          <span>↗</span>
        </div>
        <div className="card-body">
          <p className="visual-kicker">The digital<br />studio for<br /><em>the next move.</em></p>
          <div className="visual-shape"><span>01</span><div className="shape-lines"><i /><i /><i /></div></div>
        </div>
        <div className="card-footer"><span>Independent since 2020</span><span>01 — 04</span></div>
      </div>
      <span className="visual-label visual-label-one">Selected<br />work / 2024</span>
      <span className="visual-label visual-label-two">Strategy<br />Design<br />Build</span>
      <span className="visual-cross">+</span>
    </div>
  );
}

function ProjectItem({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-item">
      <div className={`project-visual visual-${project.kind}`}>
        {project.liveUrl ? (
          <a className="browser-bar" href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the live ${project.title} site`}>
            <span><i /><i /><i /></span>
            <b>{project.liveUrl.replace(/^https?:\/\//, '')}</b>
            <ArrowUpRight size={14} />
          </a>
        ) : (
          <div className="browser-bar">
            <span><i /><i /><i /></span>
            <b>{project.confidential ? 'Confidential — NDA' : `${project.title.toLowerCase().replace(/ /g, '')}.com`}</b>
            {!project.confidential && <ArrowUpRight size={14} />}
          </div>
        )}
        <img src={project.visual} alt={`${project.title} project visual`} loading="lazy" />
      </div>
      <div className="project-details">
        <div className="project-number">{project.number}</div>
        <div>
          <h3>{project.title}</h3>
          <div className="project-meta"><span>{project.category}</span><span>{project.tech}</span></div>
          <p>{project.description}</p>
          <RouterLink className="arrow-link" to={`/work/${project.slug}`} aria-label={`View ${project.title} project`}>View project <ArrowUpRight size={17} /></RouterLink>
        </div>
      </div>
    </article>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-intro">
        <p className="eyebrow eyebrow-light"><span className="orange-dot" /> 06 / Get in touch</p>
        <h2>Have a good<br /><em>one?</em></h2>
        <p>Tell me what you're working on, what isn't working yet, or just say hello. I read every message.</p>
        <div className="contact-options">
          <a href={`mailto:${contactEmail}`}><span>Email me directly</span><strong>{contactEmail} <ArrowUpRight size={16} /></strong></a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer"><span>Prefer WhatsApp?</span><strong>Start a chat <ArrowUpRight size={16} /></strong></a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-heading"><span>Or send a note</span><small>Usually reply within 2–3 days.</small></div>
        <label>Your name<input required name="name" placeholder="What should I call you?" /></label>
        <label>Your email<input required type="email" name="email" placeholder="Where can I reach you?" /></label>
        <label>Tell me a little<textarea required name="message" placeholder="What are you working on?" rows={3} /></label>
        <button className="button button-light" type="submit">{sent ? 'Your email is ready' : 'Send inquiry'} <ArrowUpRight size={17} /></button>
      </form>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero section-pad">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="orange-dot" /> Independent web studio · Yangon / Remote</p>
          <h1>Find your <em>edge</em><br />on the web.</h1>
          <p className="hero-intro">TheNiche is the independent web studio of Zaw Min Oo. I design and build digital experiences for people with something worth saying.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">See selected work <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#contact">Start a conversation <ArrowDownRight size={17} /></a>
          </div>
        </div>
        <HeroVisual />
        <a className="scroll-cue" href="#trust"><span>Scroll to explore</span><ChevronDown size={17} /></a>
      </section>

      <section className="trust-band" id="trust">
        <div className="trust-inner">
          <p>DESIGN-LED.<br /><strong>DEVELOPER-BUILT.</strong></p>
          <div className="discipline-list"><span>Strategy</span><span>Identity</span><span>Design</span><span>Development</span><span>Care</span></div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <SectionHeading number="01" label="Selected work" intro="A few things I've had the pleasure of making." />
        <div className="project-list">{projects.map((project) => <ProjectItem key={project.number} project={project} />)}</div>
      </section>

      <section className="services-section section-pad" id="services">
        <SectionHeading number="02" label="What I do" intro="Good work starts by asking better questions." />
        <div className="services-list">
          {services.map((service, index) => (
            <div className="service-row" key={service.title}>
              <span>0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ArrowUpRight size={21} />
            </div>
          ))}
        </div>
      </section>

      <section className="philosophy-section" aria-labelledby="philosophy-heading">
        <div className="section-pad philosophy-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> A few things I believe</p>
          <h2 id="philosophy-heading">Make it <em>clear.</em><br />Make it <em>matter.</em></h2>
          <div className="principles">
            {principles.map((principle) => (
              <div key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section-pad" id="process">
        <SectionHeading number="04" label="How it works" intro="A considered process, without the theatre." />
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

      <section className="about-section section-pad" id="about">
        <SectionHeading number="05" label="About" intro="A small studio with a personal point of view." />
        <div className="about-grid">
          <div className="portrait-wrap">
            <img src="/zawminoo.jpg" alt="Zaw Min Oo in a cream shirt and glasses" />
            <span className="portrait-note">Zaw Min Oo<br /><small>Designer / Developer</small></span>
          </div>
          <div className="about-copy">
            <p className="large-copy">I'm Zaw Min Oo, a designer and developer from Yangon, currently working out of Bangkok. I work with founders, teams, and good people to make the internet a little more thoughtful.</p>
            <p>There is no big agency behind TheNiche. Just me, a deep respect for the craft, and a belief that the best digital work sits somewhere between useful and beautiful.</p>
            <a className="text-link" href="/about">More about me <ArrowDownRight size={17} /></a>
            <div className="about-meta">
              <div><span>Based in</span><strong>Yangon · currently Bangkok</strong></div>
              <div><span>Working with</span><strong>People everywhere</strong></div>
              <div><span>Currently</span><strong>Taking on new work</strong></div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
