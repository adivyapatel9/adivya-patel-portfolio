import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">02 — Education</p>
          <h2 className="section-title">Academic foundation.</h2>
          <p className="section-subtitle">
            Building a strong engineering and computer science base with a specialization in Artificial Intelligence and Machine Learning.
          </p>
        </div>

        <div className="timeline">
          {EDUCATION.map((item, idx) => (
            <article
              key={item.id}
              className="surface-card timeline__item reveal"
              style={{ '--reveal-delay': `${idx * 80}ms` }}
            >
              <span
                className={`timeline__node${item.current ? ' timeline__node--active' : ''}`}
                aria-hidden="true"
              />

              <div className="timeline__header">
                <div>
                  <h3 className="timeline__degree">{item.degree}</h3>
                  <p className="timeline__specialization">{item.specialization}</p>
                </div>
                <span className={`tag${item.current ? ' tag--cyan' : ' tag--emerald'}`}>
                  {item.status}
                </span>
              </div>

              {item.institution ? (
                <p className="timeline__institution">
                  <GraduationCap size={16} aria-hidden="true" />
                  <span>{item.institution}</span>
                  <MapPin size={14} style={{ marginLeft: '0.25rem', opacity: 0.7 }} aria-hidden="true" />
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
