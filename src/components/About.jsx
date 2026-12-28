import { ImagePlus } from 'lucide-react';
import { ABOUT, PROFILE } from '../data/portfolio';
import { useAssetCheck } from '../hooks/useAssetCheck';

export function About() {
  const photoStatus = useAssetCheck(
    PROFILE.assets.profilePhoto.url,
    PROFILE.assets.profilePhoto.contentTypePrefix
  );

  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">01 — About Me</p>
          <h2 className="section-title">Curiosity, craft, and steady growth.</h2>
        </div>

        <div className="about__grid">
          <div className="reveal" style={{ '--reveal-delay': '60ms' }}>
            <figure className="portrait-frame">
              {photoStatus === 'available' ? (
                <img
                  src={PROFILE.assets.profilePhoto.url}
                  alt={`Portrait of ${PROFILE.name}`}
                  className="portrait-frame__photo"
                />
              ) : (
                <div className="portrait-frame__placeholder">
                  <div className="portrait-frame__avatar-ring" aria-hidden="true">
                    <span className="portrait-frame__monogram">{PROFILE.shortName}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--accent-cyan)' }}>
                    <ImagePlus size={15} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                      Photo Placeholder
                    </span>
                  </div>
                  <p className="portrait-frame__title">Profile Photo Ready</p>
                  <p className="portrait-frame__desc">
                    Replace this frame anytime by adding your portrait photo to:
                  </p>
                  <code className="portrait-frame__path">
                    {PROFILE.assets.profilePhoto.placePath}
                  </code>
                </div>
              )}
            </figure>
          </div>

          <div className="about__content reveal" style={{ '--reveal-delay': '120ms' }}>
            <div className="about__paragraphs">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="about__facts">
              {ABOUT.facts.map((fact) => (
                <div key={fact.label} className="fact-item">
                  <dt className="fact-item__label">{fact.label}</dt>
                  <dd className="fact-item__value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
