import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { localizedServices, localizedPrinciples, localizedPricingPackages, maintenanceNote, maintenanceNoteMy } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function ServicesPage() {
  const { lang } = useLanguage();
  const services = localizedServices(lang);
  const principles = localizedPrinciples(lang);
  const pricingPackages = localizedPricingPackages(lang);
  usePageTitle('Services & Pricing', 'Web design, development, and custom PHP app packages from TheNiche, with transparent pricing and delivery timelines.');

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ကျွန်တော် လုပ်ဆောင်သည်များ' : 'What I do'}</p>
        <h1>{lang === 'my' ? <>ဒီဇိုင်း ဦးဆောင်သည်။<br /><em>Developer တည်ဆောက်သည်။</em></> : <>Design-led.<br /><em>Developer-built.</em></>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'စည်းမျဉ်းလေးခု၊ အမြင်ရှုထောင့်တစ်ခု။ ပထမဆုံး ပုံစံမှ နောက်ဆုံး deploy အထိ သင့်ပရောဂျက်ကို ဂရုတစိုက် ခံစားရစေရန် မဟာဗျူဟာ၊ အထောက်အထား၊ ဒီဇိုင်းနှင့် တည်ဆောက်ခြင်းတို့ကို ပေါင်းစပ်ပေးပါသည်။'
            : 'Four disciplines, one point of view. I bring strategy, identity, design, and development together so your project feels considered from the first sketch to the final deploy.'}
        </p>
      </section>

      <section className="services-section section-pad">
        <SectionHeading
          number="02"
          label={lang === 'my' ? 'ကျွန်တော် လုပ်ဆောင်သည်များ' : 'What I do'}
          intro={lang === 'my' ? 'ကောင်းမွန်သော အလုပ်သည် ပိုမိုကောင်းမွန်သော မေးခွန်းများ မေးခြင်းမှ စတင်သည်။' : 'Good work starts by asking better questions.'}
        />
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
        <SectionHeading
          number="03"
          label={lang === 'my' ? 'ဈေးနှုန်း' : 'Pricing'}
          intro={lang === 'my' ? 'ရှင်းလင်းသော package များ၊ ဖုံးကွယ်ထားသော scope မရှိပါ။' : 'Straightforward packages, no hidden scope.'}
        />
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
        <p className="pricing-note">{lang === 'my' ? maintenanceNoteMy : maintenanceNote}</p>
      </section>

      <section className="philosophy-section" aria-labelledby="philosophy-heading">
        <div className="section-pad philosophy-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'ကျွန်တော် ယုံကြည်သော အချက်အနည်းငယ်' : 'A few things I believe'}</p>
          <h2 id="philosophy-heading">
            {lang === 'my'
              ? <>ရှင်းလင်းအောင် လုပ်ပါ။<br />အရေးပါအောင် လုပ်ပါ။</>
              : <>Make it <em>clear.</em><br />Make it <em>matter.</em></>}
          </h2>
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
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'နောက်တစ်ဆင့်' : 'Next'}</p>
          <h2>{lang === 'my' ? <>အတူတကွ သင့်အသာစီးကို<br />ရှာဖွေကြရအောင်။</> : <>Let's find your<br />edge together.</>}</h2>
          <Link className="button button-light" to="/contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
