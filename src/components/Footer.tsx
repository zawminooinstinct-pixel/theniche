import { Link } from 'react-router-dom';
import { localizedNavItems, contactEmail, whatsappUrl } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();
  const navItems = localizedNavItems(lang);

  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="wordmark wordmark-light" to="/"><span className="wordmark-text">The<span className="wordmark-regular">Niche</span><i>.</i></span></Link>
          <p>{lang === 'my' ? <>အနားရှိသူများအတွက်<br />ကိုယ်ပိုင် ဝဘ်ဆိုင်ရာ ဆွဲအဖွဲ့</> : <>Independent web studio<br />for people with an edge.</>}</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-label">{lang === 'my' ? 'ရှာဖွေရန်' : 'Explore'}</span>
            {navItems.map(([label, href]) => (
              <Link key={href} to={`/${href}`}>{label}</Link>
            ))}
          </div>
          <div>
            <span className="footer-label">{lang === 'my' ? 'နှုတ်ဆက်ပါ' : 'Say hello'}</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TheNiche / Zaw Min Oo</span>
        <div><a href="/#top">{lang === 'my' ? 'ကိုယ်ရေးကိုယ်တာ' : 'Privacy'}</a><a href="/#top">{lang === 'my' ? 'စည်းမျဉ်းများ' : 'Terms'}</a></div>
        <span>{lang === 'my' ? 'ဂရုတစိုက် ဒီဇိုင်းဆွဲ၍ တည်ဆောက်ထားသည်။' : 'Designed & built with care.'}</span>
      </div>
    </footer>
  );
}
