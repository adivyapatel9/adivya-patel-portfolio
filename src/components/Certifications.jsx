import { Award, Download, Eye, FileText } from 'lucide-react';
import { CERTIFICATION, PROFILE } from '../data/portfolio';

export function Certifications({ certificateStatus, onViewCertificate, onDownloadCertificate }) {
  const certUrl = PROFILE.assets.certificatePdf.url;

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header reveal">
          <p className="section-kicker">06 — Certifications &amp; Recognition</p>
          <h2 className="section-title">Formal recognition.</h2>
          <p className="section-subtitle">
            Prepared to preview and download the original certificate PDF once added to the public assets folder.
          </p>
        </div>

        <article className="surface-card certificate-card reveal" style={{ '--reveal-delay': '60ms' }}>
          <div className="certificate-preview">
            {certificateStatus === 'available' ? (
              <iframe
                src={`${certUrl}#toolbar=0&navpanes=0&scrollbar=0`}
                title={`${CERTIFICATION.title} — ${CERTIFICATION.organization}`}
                className="certificate-preview__iframe"
              />
            ) : (
              <div className="certificate-preview__frame">
                <div className="certificate-preview__icon" aria-hidden="true">
                  <FileText size={24} />
                </div>
                <p className="certificate-preview__title">Original PDF Pending Upload</p>
                <p className="certificate-preview__note">
                  Add your verified PDF certificate to enable live preview and direct download:
                </p>
                <code className="portrait-frame__path">
                  {PROFILE.assets.certificatePdf.placePath}
                </code>
              </div>
            )}
          </div>

          <div className="certificate-info">
            <div>
              <span className="tag tag--cyan">
                <Award size={13} aria-hidden="true" />
                <span>Recognition</span>
              </span>

              <h3 className="certificate-info__title">{CERTIFICATION.title}</h3>

              <blockquote className="certificate-info__quote">
                &ldquo;{CERTIFICATION.recognition}&rdquo;
              </blockquote>
            </div>

            <dl className="certificate-meta">
              <div className="fact-item">
                <dt className="fact-item__label">Issuing Org</dt>
                <dd className="fact-item__value">{CERTIFICATION.organization}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-item__label">Recipient</dt>
                <dd className="fact-item__value">{CERTIFICATION.recipient}</dd>
              </div>
              <div className="fact-item">
                <dt className="fact-item__label">Date</dt>
                <dd className="fact-item__value">{CERTIFICATION.date}</dd>
              </div>
            </dl>

            <div className="certificate-actions">
              <button
                type="button"
                id="cert-view-btn"
                className="btn btn--primary"
                onClick={onViewCertificate}
              >
                <Eye size={16} />
                <span>View Certificate</span>
              </button>

              <button
                type="button"
                id="cert-download-btn"
                className="btn btn--secondary"
                onClick={onDownloadCertificate}
              >
                <Download size={16} />
                <span>Download Certificate</span>
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
