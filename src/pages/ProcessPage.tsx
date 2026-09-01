import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import { localizedProcessStages } from '@/data/content';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function ProcessPage() {
  const { lang } = useLanguage();
  const processStages = localizedProcessStages(lang);
  usePageTitle('Process', 'A five-stage, human-centred process for design-led, developer-built websites — from first conversation to launch.');

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'အလုပ်လုပ်ပုံ' : 'How it works'}</p>
        <h1>{lang === 'my' ? <>ပြခန်းအကြောင်းအရာမပါဘဲ<br />ဂရုတစိုက် ရှိသော<br /><em>လုပ်ငန်းစဉ်။</em></> : <>A considered<br />process, without<br /><em>the theatre.</em></>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'တင်းကျပ်သော framework များ (သို့） ဝေါဟာရများကို ပိုအလေးထားသော နည်းစနစ်များ မရှိပါ။ ပထမဆုံး စကားဝိုင်းမှ ဖွင့်လှစ်ရက်အထိ ရှင်းလင်း၍ လူသားကို အခြေခံသော လမ်းကြောင်းတစ်ခုသာ ရှိပါသည်။'
            : 'No rigid frameworks or buzzword-heavy methodologies. Just a clear, human-centred path from the first conversation to launch day.'}
        </p>
      </section>

      <section className="process-section section-pad">
        <SectionHeading
          number="04"
          label={lang === 'my' ? 'အလုပ်လုပ်ပုံ' : 'How it works'}
          intro={lang === 'my' ? 'အဆင့် ငါးဆင့်၊ ရည်မှန်းချက် တစ်ခုတည်း။' : 'Five stages, one shared goal.'}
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

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'နောက်တစ်ဆင့်' : 'Next'}</p>
          <h2>{lang === 'my' ? <>စတင်ရန်<br />အသင့်ဖြစ်ပါပြီလား။</> : <>Ready to<br />begin?</>}</h2>
          <Link className="button button-light" to="/contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
