import { Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <a href="#home" className="navbar__brand">
              <span className="navbar__monogram" aria-hidden="true">
                {PROFILE.shortName}
              </span>
              <span>{PROFILE.name}</span>
            </a>
            <p className="footer__brand-desc">
              CSE (AI &amp; ML) student exploring AI tools, AI-assisted development, content creation, research, and creative technology.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">
          <p>&copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.</p>

          <div className="footer__socials">
            <a
              href={`mailto:${PROFILE.email}`}
              className="icon-btn"
              aria-label={`Email ${PROFILE.name}`}
            >
              <Mail size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={16} />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
