import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { localizedProjects } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function WorkPage() {
  const { lang } = useLanguage();
  const projects = localizedProjects(lang);
  usePageTitle('Work', 'Selected web design and development case studies from TheNiche, the independent studio of Zaw Min Oo.');

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ရွေးချယ်ထားသော လက်ရာများ' : 'Selected work'}</p>
        <h1>{lang === 'my' ? <>ကျွန်တော် <em>ပြုလုပ်ခဲ့သော</em><br />အရာများ။</> : <>Things I've<br /><em>made.</em></>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'ထုတ်ကုန်၊ ကုန်အမှတ်တံဆိပ်နှင့် ကုန်သွယ်မှုကို ကျယ်ပြန့်စွာ ဖုံးအုပ်ထားသော ပရောဂျက်များစုစည်းမှု။ တစ်ခုစီသည် စကားဝိုင်းတစ်ခုမှ စတင်ခဲ့ပြီး ကျွန်တော် ဂုဏ်ယူစွာ ပြသနိုင်သော အရာတစ်ခုနှင့် အဆုံးသတ်ခဲ့သည်။'
            : "A selection of projects spanning product, brand, and commerce. Each one started with a conversation and ended with something I'm proud to show."}
        </p>
      </section>

      <section className="work-section section-pad">
        <SectionHeading
          number="01"
          label={lang === 'my' ? 'ရွေးချယ်ထားသော လက်ရာများ' : 'Selected work'}
          intro={lang === 'my' ? 'ကျွန်တော် ပြုလုပ်ခွင့်ရခဲ့သော အရာအချို့။' : "A few things I've had the pleasure of making."}
        />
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
                    <b>{project.confidential ? (lang === 'my' ? 'လျှို့ဝှက် — NDA' : 'Confidential — NDA') : `${project.title.toLowerCase().replace(/ /g, '')}.com`}</b>
                  </div>
                )}
                <img src={project.visual} alt={`${project.title} project visual`} loading="lazy" />
              </div>
              <div className="project-details">
                <div className="project-number">{project.number}</div>
                <div>
                  <Link to={`/work/${project.slug}`}><h3>{project.title}</h3></Link>
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.tech}</span>
                    <span>{project.status}</span>
                  </div>
                  {project.longDescription.split(/\n{2,}/).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                  <div className="project-links">
                    <Link className="arrow-link" to={`/work/${project.slug}`}>{lang === 'my' ? 'ပရောဂျက် အသေးစိတ် ကြည့်ရန်' : 'View case study'} <ArrowUpRight size={17} /></Link>
                    <Link className="arrow-link" to="/contact" aria-label={`Enquire about ${project.title}`}>{lang === 'my' ? 'ဒီလို ပရောဂျက်တစ်ခု စတင်ရန်' : 'Start a project like this'} <ArrowUpRight size={17} /></Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'နောက်တစ်ဆင့်' : 'Next'}</p>
          <h2>{lang === 'my' ? <>ပရောဂျက်တစ်ခု<br />စိတ်ကူးရှိပါသလား။</> : <>Have a project<br />in mind?</>}</h2>
          <Link className="button button-light" to="/contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
