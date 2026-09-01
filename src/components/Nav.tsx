import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { navItems, contactEmail } from '@/data/content';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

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
      <Link className="nav-lang" to="/journal?lang=my" aria-label="Read the journal in Myanmar">
        <Globe size={14} /> MY
      </Link>
      <Link className="nav-cta" to="/contact">Start a project <ArrowUpRight size={15} /></Link>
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
          <Link className="mobile-menu-lang" to="/journal?lang=my">
            <Globe size={16} /> Read the journal in Myanmar
          </Link>
          <a className="mobile-menu-contact" href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </div>
      )}
    </header>
  );
}
