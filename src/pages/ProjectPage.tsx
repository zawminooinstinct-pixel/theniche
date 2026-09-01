import { useParams, Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { localizedProjects } from '@/data/content';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function ProjectPage() {
  const { slug } = useParams();
  const { lang } = useLanguage();
  const projects = localizedProjects(lang);
  const project = projects.find((p) => p.slug === slug);

  usePageTitle(project ? project.title : 'Case study not found', project?.description);

  if (!project) {
    return (
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ရှာမတွေ့ပါ' : 'Not found'}</p>
        <h1>{lang === 'my' ? <>ဒီပရောဂျက်<br />ဒီနေရာတွင် မရှိပါ။</> : <>That project<br />isn't here.</>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'ရွှေ့ပြောင်းသွားခြင်း (သို့) လင့်ခ် ပျက်နေခြင်း ဖြစ်နိုင်ပါသည်။ ကျွန်တော် ပြုလုပ်ခဲ့သော အခြားအရာများကို ကြည့်ရှုပါ။'
            : "It may have moved, or the link is off. Have a look at everything I've made instead."}
        </p>
        <Link className="button button-light" to="/work">{lang === 'my' ? 'ရွေးချယ်ထားသော လက်ရာများ ကြည့်ရန်' : 'See selected work'} <ArrowUpRight size={17} /></Link>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {project.category}</p>
        <h1>{project.title}</h1>
        <p className="page-intro">{project.description}</p>
      </section>

      <section className="project-detail-section section-pad">
        <div className={`project-visual visual-${project.kind} project-detail-visual`}>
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
          <img src={project.visual} alt={`${project.title} project visual`} />
        </div>

        <div className="project-detail-meta">
          <div><span>{lang === 'my' ? 'အမျိုးအစား' : 'Category'}</span><strong>{project.category}</strong></div>
          <div><span>{lang === 'my' ? 'နည်းပညာ' : 'Tech'}</span><strong>{project.tech}</strong></div>
          <div><span>{lang === 'my' ? 'အခြေအနေ' : 'Status'}</span><strong>{project.status}</strong></div>
        </div>

        <div className="project-detail-copy">
          {project.longDescription.split(/\n{2,}/).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {project.gallery && project.gallery.length > 0 && (
          <div className="project-gallery">
            {project.gallery.map((src, index) => (
              <img key={src} src={src} alt={`${project.title} — additional view ${index + 1}`} loading="lazy" />
            ))}
          </div>
        )}

        {project.liveUrl && (
          <a className="arrow-link" href={project.liveUrl} target="_blank" rel="noreferrer">
            {lang === 'my' ? 'Live site ကို ကြည့်ရှုရန်' : 'Visit the live site'} <ArrowUpRight size={17} />
          </a>
        )}
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'နောက်တစ်ဆင့်' : 'Next'}</p>
          <h2>{lang === 'my' ? <>ဒီလို အရာမျိုး<br />လိုချင်ပါသလား။</> : <>Want something<br />like this?</>}</h2>
          <Link className="button button-light" to="/contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
