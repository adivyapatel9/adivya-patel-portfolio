import { AlertTriangle, ExternalLink, Info } from 'lucide-react';
import { FEATURED_PROJECT, PROFILE } from '../data/portfolio';
import { useAssetCheck } from '../hooks/useAssetCheck';
import { GitHubIcon } from './BrandIcons';

export function Projects() {
  const screenshotStatus = useAssetCheck(
    PROFILE.assets.projectScreenshot.url,
    PROFILE.assets.projectScreenshot.contentTypePrefix
  );

  const imageSrc =
    screenshotStatus === 'available'
      ? PROFILE.assets.projectScreenshot.url
      : PROFILE.assets.projectScreenshot.fallbackUrl;

  const imageAlt =
    screenshotStatus === 'available'
      ? 'Screenshot of PromptShield intelligent LLM security firewall demo'
      : 'Architectural cybersecurity concept artwork representing PromptShield prompt firewall';

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">04 — Projects</p>
          <h2 className="section-title">Featured project.</h2>
          <p className="section-subtitle">
            Exploring AI application security through an early prototype built with Python, FastAPI, and AI-assisted development tools.
          </p>
        </div>

        <article className="surface-card project-featured reveal" style={{ '--reveal-delay': '60ms' }}>
          <div className="project-featured__media">
            <img src={imageSrc} alt={imageAlt} className="project-featured__img" />
            <div className="project-featured__media-scrim" aria-hidden="true" />

            <div className="project-featured__media-top">
              <span className="tag tag--amber">{FEATURED_PROJECT.status}</span>
              <span className="tag tag--blue">Featured</span>
            </div>

            <div className="project-featured__media-bottom">
              <p className="project-featured__media-caption">
                {screenshotStatus === 'available'
                  ? 'Actual project screenshot'
                  : 'Concept visual · Replace anytime at public/assets/promptshield-preview.png'}
              </p>
            </div>
          </div>

          <div className="project-featured__body">
            <div>
              <div className="project-featured__eyebrow">
                <span className="tag tag--amber">{FEATURED_PROJECT.status}</span>
                <span className="tag">Python · FastAPI</span>
              </div>
              <h3 className="project-featured__name" style={{ marginTop: '0.9rem' }}>
                {FEATURED_PROJECT.name}
              </h3>
              <p className="project-featured__subtitle">{FEATURED_PROJECT.title}</p>
            </div>

            <p className="project-featured__description">{FEATURED_PROJECT.description}</p>

            <div className="project-notice" role="note">
              <AlertTriangle size={17} aria-hidden="true" />
              <span>{FEATURED_PROJECT.prototypeNote}</span>
            </div>

            <div className="project-detail-group">
              <p className="project-detail-label">Areas of Focus</p>
              <div className="skill-chips">
                {FEATURED_PROJECT.focusAreas.map((area) => (
                  <span key={area} className="skill-chip">
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-detail-group">
              <p className="project-detail-label">Technologies</p>
              <div className="skill-chips">
                {FEATURED_PROJECT.technologies.map((tech) => (
                  <span key={tech} className="tag tag--cyan">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-detail-group">
              <p className="project-detail-label">My Contribution</p>
              <ul className="project-contributions">
                {FEATURED_PROJECT.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="project-featured__actions">
              <a
                href={FEATURED_PROJECT.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="project-promptshield-demo"
                className="btn btn--primary"
              >
                <span>View Live Demo</span>
                <ExternalLink size={16} />
              </a>
              <a
                href={FEATURED_PROJECT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="project-promptshield-github"
                className="btn btn--secondary"
              >
                <GitHubIcon size={16} />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        </article>

        <p className="projects-footnote reveal" style={{ '--reveal-delay': '120ms' }}>
          <Info size={15} aria-hidden="true" />
          <span>Additional academic and independent projects will be added here as they are completed.</span>
        </p>
      </div>
    </section>
  );
}
