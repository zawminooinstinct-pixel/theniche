import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { usePageTitle } from '@/hooks/usePageTitle';
import { useLanguage } from '@/lib/LanguageContext';

export default function AboutPage() {
  const { lang } = useLanguage();
  usePageTitle('About', 'Meet Zaw Min Oo, the designer and developer behind TheNiche, an independent web studio based in Yangon.');

  return (
    <>
      <section className="page-hero section-pad">
        <p className="eyebrow"><span className="orange-dot" /> {lang === 'my' ? 'အကြောင်း' : 'About'}</p>
        <h1>{lang === 'my' ? <>ကိုယ်ပိုင် အမြင်ရှုထောင့်ရှိသော<br />စတူဒီယိုငယ်<br /><em>တစ်ခု။</em></> : <>A small studio<br />with a personal<br /><em>point of view.</em></>}</h1>
        <p className="page-intro">
          {lang === 'my'
            ? 'TheNiche နောက်ကွယ်တွင် ကုမ္ပဏီကြီးတစ်ခု မရှိပါ။ ကျွန်တော်တစ်ဦးတည်းသာ ရှိပြီး၊ လက်မှုပညာအပေါ် နက်နဲသော လေးစားမှုနှင့် အသုံးဝင်ခြင်းနှင့် လှပခြင်းကြားတွင် အကောင်းဆုံး ဒစ်ဂျစ်တယ် လက်ရာများ ရှိသည်ဟူသော ယုံကြည်ချက်တစ်ခုသာ ရှိပါသည်။'
            : 'There is no big agency behind TheNiche. Just me, a deep respect for the craft, and a belief that the best digital work sits somewhere between useful and beautiful.'}
        </p>
      </section>

      <section className="about-section section-pad">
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
            <p>
              {lang === 'my'
                ? 'ကျွန်တော့်အလုပ်သည် ဝဘ်ဒီဇိုင်း၊ တည်ဆောက်ခြင်း၊ ကုန်အမှတ်တံဆိပ် ညွှန်ကြားမှုနှင့် ဒစ်ဂျစ်တယ် မဟာဗျူဟာများကို ဖုံးအုပ်ထားပါသည်။ ကျွန်တော်သည် လိမ္မာပါးနပ်မှုထက် ရှင်းလင်းမှုကို၊ လူများ၏ အချိန်ကို လေးစားသော အသေးစိတ်ချက်များကို၊ ဖွင့်လှစ်ပြီးနောက်လည်း ခံနိုင်ရည်ရှိသော အရာများ တည်ဆောက်ခြင်းကို ယုံကြည်ပါသည်။ အစမှ စတင်နေသည်ဖြစ်စေ၊ ရှိပြီးသား အရာတစ်ခုကို ပြန်လည် တိုးတက်အောင်ပြုလုပ်နေသည်ဖြစ်စေ၊ ရည်မှန်းချက်မှာ တူညီပါသည် — အသုံးဝင်၍ ရိုးသားပြီး တည်ငြိမ်စွာ ယုံကြည်မှုရှိသော အရာတစ်ခု ဖန်တီးရန်ဖြစ်သည်။'
                : "My work spans web design, development, brand direction, and digital strategy. I believe in clarity over cleverness, in details that respect people's time, and in building things that last beyond the launch. Whether you're starting from scratch or refining something that already exists, the goal is the same: to make something useful, honest, and quietly confident."}
            </p>
            <Link className="text-link" to="/contact">{lang === 'my' ? 'ဆက်သွယ်ရန်' : 'Get in touch'} <ArrowDownRight size={17} /></Link>
            <div className="about-meta">
              <div><span>{lang === 'my' ? 'နေထိုင်ရာ' : 'Based in'}</span><strong>{lang === 'my' ? 'ရန်ကုန် · လက်ရှိ ဘန်ကောက်' : 'Yangon · currently Bangkok'}</strong></div>
              <div><span>{lang === 'my' ? 'အလုပ်လုပ်ဖော်' : 'Working with'}</span><strong>{lang === 'my' ? 'နေရာတိုင်းမှ လူများ' : 'People everywhere'}</strong></div>
              <div><span>{lang === 'my' ? 'လက်ရှိ' : 'Currently'}</span><strong>{lang === 'my' ? 'အလုပ်အသစ်များ လက်ခံနေဆဲ' : 'Taking on new work'}</strong></div>
              <div><span>{lang === 'my' ? 'အထောက်အထား' : 'Disciplines'}</span><strong>{lang === 'my' ? 'ဒီဇိုင်း၊ တည်ဆောက်ခြင်း၊ Brand၊ မဟာဗျူဟာ' : 'Design, Dev, Brand, Strategy'}</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta section-pad">
        <div className="contact-cta-inner">
          <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? 'နောက်တစ်ဆင့်' : 'Next'}</p>
          <h2>{lang === 'my' ? <>ကောင်းမွန်သော အရာတစ်ခု<br />တည်ဆောက်ကြရအောင်။</> : <>Let's make<br />something good.</>}</h2>
          <Link className="button button-light" to="/contact">{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a conversation'} <ArrowDownRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
