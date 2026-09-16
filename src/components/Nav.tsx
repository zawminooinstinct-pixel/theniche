import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { localizedNavItems, contactEmail } from '@/data/content';
import { useLanguage } from '@/lib/LanguageContext';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { lang, setLang } = useLanguage();
  const navItems = localizedNavItems(lang);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // .mobile-menu is fixed full-height once open; stop the page behind it
  // from scrolling so it can't peek through or be interacted with.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <Link className="wordmark" to="/" aria-label="TheNiche home">
        <svg viewBox="0 0 512 512" aria-hidden="true">
          <path
            d="M 62 302
               C 112 263, 160 194, 211 153
               C 239 131, 267 126, 282 143
               C 304 168, 291 224, 281 267
               C 272 307, 278 329, 301 337
               C 325 345, 355 326, 385 300"
            fill="none" stroke="currentColor" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="422" cy="300" r="18" fill="#ef6b3e" />
        </svg>
        <span className="wordmark-text">The<span className="wordmark-regular">Niche</span><i>.</i></span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, href]) => (
          <Link key={href} to={`/${href}`}>{label}</Link>
        ))}
      </nav>
      <button
        type="button"
        className="nav-lang"
        onClick={() => setLang(lang === 'en' ? 'my' : 'en')}
        aria-label={lang === 'en' ? 'Switch site language to Myanmar' : 'ဝဘ်ဆိုက်ဘာသာစကားကို အင်္ဂလိပ်သို့ ပြောင်းရန်'}
      >
        <Globe size={14} /> {lang === 'en' ? 'MY' : 'EN'}
      </button>
      <Link className="nav-cta" to="/contact">{lang === 'my' ? 'ပရောဂျက် စတင်ရန်' : 'Start a project'} <ArrowUpRight size={15} /></Link>
      <button
        className="menu-toggle"
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map(([label, href], index) => (
            <Link key={href} to={`/${href}`}>
              <span>0{index + 1}</span>{label}<ArrowUpRight size={18} />
            </Link>
          ))}
          <button type="button" className="mobile-menu-lang" onClick={() => setLang(lang === 'en' ? 'my' : 'en')}>
            <Globe size={16} /> {lang === 'en' ? 'မြန်မာဘာသာဖြင့် ကြည့်ရန်' : 'View in English'}
          </button>
          <a className="mobile-menu-contact" href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </div>
      )}
    </header>
  );
}
