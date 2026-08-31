import { Link } from 'react-router-dom';
import { navItems, contactEmail, whatsappUrl } from '@/data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="wordmark wordmark-light" to="/"><span className="wordmark-text">The<span className="wordmark-regular">Niche</span><i>.</i></span></Link>
          <p>Independent web studio<br />for people with an edge.</p>
        </div>
        <div className="footer-links">
          <div>
            <span className="footer-label">Explore</span>
            {navItems.map(([label, href]) => (
              <Link key={href} to={`/${href}`}>{label}</Link>
            ))}
          </div>
          <div>
            <span className="footer-label">Say hello</span>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 TheNiche / Zaw Min Oo</span>
        <div><a href="/#top">Privacy</a><a href="/#top">Terms</a></div>
        <span>Designed &amp; built with care.</span>
      </div>
    </footer>
  );
}
