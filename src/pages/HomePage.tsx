import { Link as RouterLink } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { localizedProjects, localizedServices, localizedProcessStages, localizedPrinciples, type Project } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { useLanguage } from '@/lib/LanguageContext';
import type { Lang } from '@/lib/LanguageContext';

function HeroVisual({ lang }: { lang: Lang }) {
  return (
    <div className="hero-visual reveal">
      <div className="hero-card">
        <div className="card-top">
          <span className="window-dots"><i /><i /><i /></span>
          <span>theniche.dev / selected</span>
          <span>↗</span>
        </div>
        <div className="card-body">
          <p className="visual-kicker">
            {lang === 'my'
              ? <>နောက်လှမ်းစား<br />အတွက်<br /><em>ဒစ်ဂျစ်တယ် စတူဒီယို။</em></>
              : <>The digital<br />studio for<br /><em>the next move.</em></>}
          </p>
          <div className="visual-shape"><span>01</span><div className="shape-lines"><i /><i /><i /></div></div>
        </div>
        <div className="card-footer"><span>{lang === 'my' ? '၂၀၂၀ ကတည်းက ကိုယ်ပိုင်' : 'Independent since 2020'}</span><span>01 — 04</span></div>
      </div>
      <span className="visual-label visual-label-one">{lang === 'my' ? <>ရွေးချယ်ထားသော<br />လက်ရာ / ၂၀၂၄</> : <>Selected<br />work / 2024</>}</span>
      <span className="visual-label visual-label-two">{lang === 'my' ? <>မဟာဗျူဟာ<br />ဒီဇိုင်း<br />တည်ဆောက်ခြင်း</> : <>Strategy<br />Design<br />Build</>}</span>
      <span className="visual-cross">+</span>
    </div>
  );
}

function ProjectItem({ project, lang }: { project: Project; lang: Lang }) {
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
            <b>{project.confidential ? (lang === 'my' ? 'လျှို့ဝှက် — NDA' : 'Confidential — NDA') : `${project.title.toLowerCase().replace(/ /g, '')}.com`}</b>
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
          <RouterLink className="arrow-link" to={`/work/${project.slug}`} aria-label={`View ${project.title} project`}>
            {lang === 'my' ? 'ပရောဂျက် ကြည့်ရန်' : 'View project'} <ArrowUpRight size={17} />
          </RouterLink>
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const { lang } = useLanguage();
  const projects = localizedProjects(lang);
  const services = localizedServices(lang);
  const processStages = localizedProcessStages(lang);
  const principles = localizedPrinciples(lang);

  return (
    <>
      <section className="hero section-pad">
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'ကိုယ်ပိုင် ဝဘ်စတူဒီယို · ရန်ကုန် / အဝေးမှ' : 'Independent web studio · Yangon / Remote'}</p>
          <h1>
            {lang === 'my'
              ? <>ဝဘ်ပေါ်တွင် သင့် <em>အသာစီး</em><br />ရှာဖွေပါ။</>
              : <>Find your <em>edge</em><br />on the web.</>}
          </h1>
          <p className="hero-intro">
            {lang === 'my'
              ? 'TheNiche သည် Zaw Min Oo ၏ ကိုယ်ပိုင် ဝဘ်စတူဒီယိုဖြစ်သည်။ ပြောစရာအရာရှိသူများအတွက် ဒစ်ဂျစ်တယ် အတွေ့အကြုံများကို ဒီဇိုင်းဆွဲ၍ တည်ဆောက်ပေးပါသည်။'
              : 'TheNiche is the independent web studio of Zaw Min Oo. I design and build digital experiences for people with something worth saying.'}
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">{lang === 'my' ? 'ရွေးချယ်ထားသော လက်ရာများ ကြည့်ရန်' : 'See selected work'} <ArrowUpRight size={17} /></a>
            <a className="text-link" href="#contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></a>
          </div>
        </div>
        <HeroVisual lang={lang} />
        <a className="scroll-cue" href="#trust"><span>{lang === 'my' ? 'ဆက်လက် ကြည့်ရှုရန် ဆွဲချပါ' : 'Scroll to explore'}</span><ChevronDown size={17} /></a>
      </section>

      <section className="trust-band" id="trust">
        <div className="trust-inner">
          <p>{lang === 'my' ? <>ဒီဇိုင်းဦးဆောင်သည်။<br /><strong>ဆော့ဖ်ဝဲ တည်ဆောက်သည်။</strong></> : <>DESIGN-LED.<br /><strong>DEVELOPER-BUILT.</strong></>}</p>
          <div className="discipline-list">
            {(lang === 'my'
              ? ['မဟာဗျူဟာ', 'အထောက်အထား', 'ဒီဇိုင်း', 'တည်ဆောက်ခြင်း', 'ဂရုစိုက်မှု']
              : ['Strategy', 'Identity', 'Design', 'Development', 'Care']
            ).map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <SectionHeading
          number="01"
          label={lang === 'my' ? 'ရွေးချယ်ထားသော လက်ရာများ' : 'Selected work'}
          intro={lang === 'my' ? 'ကျွန်တော် ပြုလုပ်ခွင့်ရခဲ့သော အရာအချို့။' : "A few things I've had the pleasure of making."}
        />
        <div className="project-list">{projects.map((project) => <ProjectItem key={project.number} project={project} lang={lang} />)}</div>
      </section>

      <section className="services-section section-pad" id="services">
        <SectionHeading
          number="02"
          label={lang === 'my' ? 'ကျွန်တော် လုပ်ဆောင်သည်များ' : 'What I do'}
          intro={lang === 'my' ? 'ကောင်းမွန်သော အလုပ်သည် ပိုမိုကောင်းမွန်သော မေးခွန်းများ မေးခြင်းမှ စတင်သည်။' : 'Good work starts by asking better questions.'}
        />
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

      <section className="process-section section-pad" id="process">
        <SectionHeading
          number="04"
          label={lang === 'my' ? 'အလုပ်လုပ်ပုံ' : 'How it works'}
          intro={lang === 'my' ? 'ပြခန်းအကြောင်းအရာမပါဘဲ ဂရုတစိုက် ရှိသော လုပ်ငန်းစဉ်တစ်ခု။' : 'A considered process, without the theatre.'}
        />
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
        <SectionHeading
          number="05"
          label={lang === 'my' ? 'အကြောင်း' : 'About'}
          intro={lang === 'my' ? 'ကိုယ်ပိုင် အမြင်ရှုထောင့်ရှိသော စတူဒီယိုငယ်တစ်ခု။' : 'A small studio with a personal point of view.'}
        />
        <div className="about-grid">
          <div className="portrait-wrap">
            <img src="/zawminoo.jpg" alt="Zaw Min Oo in a cream shirt and glasses" />
            <span className="portrait-note">Zaw Min Oo<br /><small>{lang === 'my' ? 'ဒီဇိုင်နာ / ဆော့ဖ်ဝဲအင်ဂျင်နီယာ' : 'Designer / Developer'}</small></span>
          </div>
          <div className="about-copy">
            <p className="large-copy">
              {lang === 'my'
                ? 'ကျွန်တော်က Zaw Min Oo ဖြစ်ပြီး ရန်ကုန်မှ ဒီဇိုင်နာနှင့် developer တစ်ဦးဖြစ်ပါသည်၊ လက်ရှိတွင် ဘန်ကောက်၌ အလုပ်လုပ်နေပါသည်။ Internet ကို အနည်းငယ် ပိုမို တွေးတောနိုင်စေရန် founder များ၊ team များနှင့် ကောင်းမွန်သော လူများနှင့် ပူးပေါင်း အလုပ်လုပ်ပါသည်။'
                : "I'm Zaw Min Oo, a designer and developer from Yangon, currently working out of Bangkok. I work with founders, teams, and good people to make the internet a little more thoughtful."}
            </p>
            <p>
              {lang === 'my'
                ? 'TheNiche နောက်ကွယ်တွင် ကုမ္ပဏီကြီးတစ်ခု မရှိပါ။ ကျွန်တော်တစ်ဦးတည်းသာ ရှိပြီး၊ လက်မှုပညာအပေါ် နက်နဲသော လေးစားမှုနှင့် အသုံးဝင်ခြင်းနှင့် လှပခြင်းကြားတွင် အကောင်းဆုံး ဒစ်ဂျစ်တယ် လက်ရာများ ရှိသည်ဟူသော ယုံကြည်ချက်တစ်ခုသာ ရှိပါသည်။'
                : 'There is no big agency behind TheNiche. Just me, a deep respect for the craft, and a belief that the best digital work sits somewhere between useful and beautiful.'}
            </p>
            <RouterLink className="text-link" to="/about">{lang === 'my' ? 'ကျွန်တော့်အကြောင်း ပိုမိုကြည့်ရန်' : 'More about me'} <ArrowDownRight size={17} /></RouterLink>
            <div className="about-meta">
              <div><span>{lang === 'my' ? 'နေထိုင်ရာ' : 'Based in'}</span><strong>{lang === 'my' ? 'ရန်ကုန် · လက်ရှိ ဘန်ကောက်' : 'Yangon · currently Bangkok'}</strong></div>
              <div><span>{lang === 'my' ? 'အလုပ်လုပ်ဖော်' : 'Working with'}</span><strong>{lang === 'my' ? 'နေရာတိုင်းမှ လူများ' : 'People everywhere'}</strong></div>
              <div><span>{lang === 'my' ? 'လက်ရှိ' : 'Currently'}</span><strong>{lang === 'my' ? 'အလုပ်အသစ်များ လက်ခံနေဆဲ' : 'Taking on new work'}</strong></div>
            </div>
          </div>
        </div>
      </section>

      <ContactForm />
    </>
  );
}
