import { useState, type FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contactEmail, whatsappUrl } from '@/data/content';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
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
        throw new Error(result?.error || 'Something went wrong sending that. Please try again.');
      }
      setStatus('sent');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Something went wrong sending that. Please try again.');
    }
  };

  const busy = status === 'sending' || status === 'sent';
  const buttonLabel = status === 'sending' ? 'Sending…' : status === 'sent' ? 'Message sent' : status === 'error' ? 'Try again' : 'Send inquiry';

  return (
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
        <label>Your name<input required name="name" placeholder="What should I call you?" disabled={busy} /></label>
        <label>Your email<input required type="email" name="email" placeholder="Where can I reach you?" disabled={busy} /></label>
        <label>Tell me a little<textarea required name="message" placeholder="What are you working on?" rows={3} disabled={busy} /></label>
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp-field" aria-hidden="true" />
        <button className="button button-light" type="submit" disabled={busy}>{buttonLabel} <ArrowUpRight size={17} /></button>
        {status === 'error' && (
          <p className="form-error">{error} Or email me directly at <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.</p>
        )}
      </form>
    </section>
  );
}
