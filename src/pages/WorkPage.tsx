import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';

export default function WorkPage() {
  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> Selected work</p>
        <h1>Things I've<br /><em>made.</em></h1>
        <p className="page-intro">A selection of projects spanning product, brand, and commerce. Each one started with a conversation and ended with something I'm proud to show.</p>
      </section>

      <section className="work-section section-pad">
        <SectionHeading number="01" label="Selected work" intro="A few things I've had the pleasure of making." />
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-item" key={project.number}>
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
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.tech}</span>
                    <span>{project.status}</span>
                  </div>
                  <p>{project.longDescription}</p>
                  <Link className="arrow-link" to="/contact" aria-label={`Enquire about ${project.title}`}>Start a project like this <ArrowUpRight size={17} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> Next</p>
          <h2>Have a project<br />in mind?</h2>
          <Link className="button button-light" to="/contact">Start a conversation <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
