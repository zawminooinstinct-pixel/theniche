import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems, contactEmail } from '@/data/content';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const linkHref = (href: string) => (isHome ? `#${href}` : `/#${href}`);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <Link className="wordmark" to="/" aria-label="TheNiche home">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path d="M 32 20 L 32 78 L 76 78" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="60" y="14" width="19" height="19" rx="3" fill="#ef6b3e" />
        </svg>
        the<span>niche</span><i>.</i>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, href]) => (
          <a key={href} href={linkHref(href)}>{label}</a>
        ))}
      </nav>
      <a className="nav-cta" href={linkHref('contact')}>Start a project <ArrowUpRight size={15} /></a>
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
            <a key={href} href={linkHref(href)}>
              <span>0{index + 1}</span>{label}<ArrowUpRight size={18} />
            </a>
          ))}
          <a className="mobile-menu-contact" href={`mailto:${contactEmail}`}>{contactEmail}</a>
        </div>
      )}
    </header>
  );
}
