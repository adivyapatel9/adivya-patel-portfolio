import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">05 — Experience &amp; Volunteering</p>
          <h2 className="section-title">Contributing with purpose.</h2>
          <p className="section-subtitle">
            Hands-on volunteer experience supporting social awareness through research-driven, structured writing.
          </p>
        </div>

        <article className="surface-card experience-card reveal" style={{ '--reveal-delay': '60ms' }}>
          <div className="experience-card__meta">
            <div className="skill-card__icon" aria-hidden="true">
              <HeartHandshake size={20} />
            </div>

            <div>
              <h3 className="experience-card__role">{EXPERIENCE.role}</h3>
              <p className="experience-card__org">{EXPERIENCE.organization}</p>
            </div>

            <div className="project-detail-group">
              <p className="project-detail-label">Initiatives</p>
              <div className="skill-chips">
                {EXPERIENCE.projects.map((proj) => (
                  <span key={proj} className="tag tag--blue">
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            <p className="experience-card__desc">{EXPERIENCE.description}</p>
          </div>

          <div className="experience-card__body">
            <div className="project-detail-group">
              <p className="project-detail-label">Key Contributions</p>
              <ul className="check-list">
                {EXPERIENCE.contributions.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="project-detail-group">
              <p className="project-detail-label">Skills Developed</p>
              <div className="skill-chips">
                {EXPERIENCE.skillsDeveloped.map((skill) => (
                  <span key={skill} className="skill-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
