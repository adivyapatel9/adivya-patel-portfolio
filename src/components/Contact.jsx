import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export function Contact({ onResumeAction }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for non-secure or restricted clipboard contexts
      const textArea = document.createElement('textarea');
      textArea.value = PROFILE.email;
      textArea.setAttribute('readonly', '');
      textArea.style.position = 'absolute';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">07 — Contact Me</p>
          <h2 className="section-title">Let&apos;s connect.</h2>
          <p className="section-subtitle">
            Open to internship opportunities, entry-level roles, collaborations, and conversations around AI, content, and creative technology.
          </p>
        </div>

        <div className="contact-layout">
          <div className="surface-card contact-cta reveal" style={{ '--reveal-delay': '60ms' }}>
            <div>
              <h3 className="contact-cta__title">
                Have an opportunity or idea worth discussing?
              </h3>
              <p className="contact-cta__text" style={{ marginTop: '0.85rem' }}>
                Direct email is the fastest and most reliable way to reach me. I typically respond promptly to internship inquiries, project collaborations, and professional introductions.
              </p>
            </div>

            <div className="contact-email-box">
              <span className="contact-email-box__address">{PROFILE.email}</span>
              <button
                type="button"
                id="contact-copy-email"
                className="btn btn--ghost btn--sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            <div className="contact-cta__buttons">
              <a
                href={`mailto:${PROFILE.email}`}
                id="contact-email-btn"
                className="btn btn--primary"
              >
                <Mail size={16} />
                <span>Email Me</span>
              </a>

              <button
                type="button"
                id="contact-resume-btn"
                className="btn btn--secondary"
                onClick={onResumeAction}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </button>
            </div>

            <p className="contact-cta__note">
              Using a direct email link instead of a static form ensures every message reaches my inbox reliably without requiring an external form backend.
            </p>
          </div>

          <div className="contact-channels reveal" style={{ '--reveal-delay': '120ms' }}>
            <a
              href={`mailto:${PROFILE.email}`}
              className="surface-card channel-card"
              id="channel-email-card"
            >
              <div className="channel-card__left">
                <div className="channel-card__icon" aria-hidden="true">
                  <Mail size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="channel-card__label">Email</p>
                  <p className="channel-card__value">{PROFILE.email}</p>
                </div>
              </div>
              <ArrowUpRight size={18} className="channel-card__arrow" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card channel-card"
              id="channel-linkedin-card"
            >
              <div className="channel-card__left">
                <div className="channel-card__icon" aria-hidden="true">
                  <LinkedInIcon size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="channel-card__label">LinkedIn</p>
                  <p className="channel-card__value">linkedin.com/in/adivya-patel-45a1703a0</p>
                </div>
              </div>
              <ArrowUpRight size={18} className="channel-card__arrow" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card channel-card"
              id="channel-github-card"
            >
              <div className="channel-card__left">
                <div className="channel-card__icon" aria-hidden="true">
                  <GitHubIcon size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="channel-card__label">GitHub</p>
                  <p className="channel-card__value">github.com/adivyapatel9</p>
                </div>
              </div>
              <ArrowUpRight size={18} className="channel-card__arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
