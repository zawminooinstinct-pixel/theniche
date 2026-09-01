import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactEmail, whatsappUrl } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const defaultErrorText = {
  en: 'Something went wrong sending that. Please try again.',
  my: 'ပို့ဆောင်ရာတွင် တစ်ခုခု မှားယွင်းသွားပါသည်။ ထပ်မံ ကြိုးစားကြည့်ပါ။',
};

export default function ContactForm() {
  const { lang } = useLanguage();
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field, bots often do.
    if (data.get('company')) {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('name'),
          email: data.get('email'),
          message: data.get('message'),
          company: data.get('company'),
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.error || defaultErrorText[lang]);
      }
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : defaultErrorText[lang]);
    }
  };

  const busy = status === 'sending' || status === 'sent';
  const buttonLabel = lang === 'my'
    ? (status === 'sending' ? 'ပို့နေသည်…' : status === 'sent' ? 'စာပို့ပြီးပါပြီ' : status === 'error' ? 'ထပ်မံ ကြိုးစားရန်' : 'စာပို့ရန်')
    : (status === 'sending' ? 'Sending…' : status === 'sent' ? 'Message sent' : status === 'error' ? 'Try again' : 'Send inquiry');

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-intro">
        <p className="eyebrow eyebrow-light"><span className="orange-dot" /> {lang === 'my' ? '၀၆ / ဆက်သွယ်ရန်' : '06 / Get in touch'}</p>
        <h2>{lang === 'my' ? <>နေကောင်းလား<br /><em>ဟင်း?</em></> : <>Have a good<br /><em>one?</em></>}</h2>
        <p>{lang === 'my' ? 'သင်ဘာလုပ်နေသလဲ၊ ဘာက မကောင်းသေးသလဲ၊ (သို့） နှုတ်ဆက်ရုံပဲ ပြောပါ။ ကျွန်တော် message တိုင်းကို ဖတ်ပါသည်။' : "Tell me what you're working on, what isn't working yet, or just say hello. I read every message."}</p>
        <div className="contact-options">
          <a href={`mailto:${contactEmail}`}><span>{lang === 'my' ? 'တိုက်ရိုက် Email ပို့ရန်' : 'Email me directly'}</span><strong>{contactEmail} <ArrowUpRight size={16} /></strong></a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer"><span>{lang === 'my' ? 'WhatsApp ကို ပိုကြိုက်လား?' : 'Prefer WhatsApp?'}</span><strong>{lang === 'my' ? 'စကားပြောစတင်ရန်' : 'Start a chat'} <ArrowUpRight size={16} /></strong></a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-heading"><span>{lang === 'my' ? 'သို့မဟုတ် မှတ်ချက်တစ်ခု ပို့ရန်' : 'Or send a note'}</span><small>{lang === 'my' ? 'ပုံမှန် ၂–၃ ရက်အတွင်း ပြန်ကြားပါမည်။' : 'Usually reply within 2–3 days.'}</small></div>
        <label>{lang === 'my' ? 'သင့်နာမည်' : 'Your name'}<input required name="name" placeholder={lang === 'my' ? 'ဘယ်လို ခေါ်ရမလဲ?' : 'What should I call you?'} disabled={busy} /></label>
        <label>{lang === 'my' ? 'သင့် Email' : 'Your email'}<input required type="email" name="email" placeholder={lang === 'my' ? 'ဘယ်နေရာမှာ ဆက်သွယ်ရမလဲ?' : 'Where can I reach you?'} disabled={busy} /></label>
        <label>{lang === 'my' ? 'အနည်းငယ် ပြောပြပါ' : 'Tell me a little'}<textarea required name="message" placeholder={lang === 'my' ? 'ဘာအလုပ် လုပ်နေပါသလဲ?' : 'What are you working on?'} rows={3} disabled={busy} /></label>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />
        <button className="button button-light" type="submit" disabled={busy}>{buttonLabel} <ArrowUpRight size={17} /></button>
        {status === 'error' && (
          <p className="form-error">{error} {lang === 'my' ? <>(သို့） တိုက်ရိုက် <a href={`mailto:${contactEmail}`}>{contactEmail}</a> သို့ ဆက်သွယ်ပါ။</> : <>Or email me directly at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</>}</p>
        )}
      </form>
    </section>
  );
}
