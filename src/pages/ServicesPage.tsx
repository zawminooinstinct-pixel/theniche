import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { services, principles, pricingPackages, maintenanceNote } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function ServicesPage() {
  usePageTitle('Services & Pricing', 'Web design, development, and custom PHP app packages from TheNiche, with transparent pricing and delivery timelines.');
  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> What I do</p>
        <h1>Design-led.<br /><em>Developer-built.</em></h1>
        <p className="page-intro">Four disciplines, one point of view. I bring strategy, identity, design, and development together so your project feels considered from the first sketch to the final deploy.</p>
      </section>

      <section className="services-section section-pad">
        <SectionHeading number="02" label="What I do" intro="Good work starts by asking better questions." />
        <div className="services-list">
          {services.map((service) => (
            <div className="service-row service-row-detailed" key={service.number}>
              <span>{service.number}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-points">
                  {service.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
              <ArrowUpRight size={21} />
            </div>
          ))}
        </div>
      </section>

      <section className="pricing-section section-pad">
        <SectionHeading number="03" label="Pricing" intro="Straightforward packages, no hidden scope." />
        <div className="pricing-list">
          {pricingPackages.map((pkg) => (
            <div className="pricing-row" key={pkg.number}>
              <span>{pkg.number}</span>
              <div>
                <h3>{pkg.type}</h3>
                <p>{pkg.audience}</p>
                <div className="pricing-meta">
                  <span className="pricing-price">{pkg.price}</span>
                  <span className="pricing-speed">{pkg.speed}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="pricing-note">{maintenanceNote}</p>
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

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> Next</p>
          <h2>Let's find your<br />edge together.</h2>
          <Link className="button button-light" to="/contact">Start a conversation <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
