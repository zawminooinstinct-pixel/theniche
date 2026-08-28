import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactEmail, whatsappUrl } from '@/data/content';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function ContactPage() {
  usePageTitle('Contact', 'Start a project with TheNiche — email, WhatsApp, or send a note directly.');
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
    <>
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
    </>
  );
}
