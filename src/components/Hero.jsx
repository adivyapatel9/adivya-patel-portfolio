import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Hero({ onResumeAction }) {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <p className="hero__identity">
              <span className="hero__identity-rule" aria-hidden="true" />
              <span>{PROFILE.name}</span>
            </p>

            <p className="hero__headline-sub">{PROFILE.headline}</p>

            <h1 className="hero__title">{PROFILE.heroHeading}</h1>

            <p className="hero__intro">{PROFILE.heroIntro}</p>

            <div className="hero__actions">
              <a href="#projects" id="hero-explore-btn" className="btn btn--primary">
                <span>Explore My Work</span>
                <ArrowUpRight size={17} />
              </a>

              <a href="#contact" id="hero-contact-btn" className="btn btn--secondary">
                <Mail size={16} />
                <span>Contact Me</span>
              </a>

              <button
                type="button"
                id="hero-resume-btn"
                className="btn btn--ghost"
                onClick={onResumeAction}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </button>
            </div>

            <div className="hero__socials">
              <span className="hero__socials-label">Connect</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-linkedin-link"
                className="social-link"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                id="hero-github-link"
                className="social-link"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <figure className="hero__artwork-frame">
              <img
                src={PROFILE.assets.heroArtwork}
                alt="Abstract smoked glass and slate geometric sculpture representing AI and creative technology"
              />
              <div className="hero__artwork-overlay" aria-hidden="true" />
              <figcaption className="hero__visual-caption">
                <div className="hero__visual-meta">
                  <span className="hero__visual-label">CSE — AI &amp; ML</span>
                  <span className="hero__visual-title">RJIT, Tekanpur</span>
                </div>
                <span className="tag tag--cyan">First Year</span>
              </figcaption>
            </figure>
            <p className="hero__visual-note">
              Portrait placeholder is ready in the About section for your photo.
            </p>
          </div>
        </div>

        <a href="#about" className="hero__scroll-cue">
          <ArrowDown size={14} />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}
