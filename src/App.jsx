import { useCallback, useMemo, useState } from 'react';
import { About } from './components/About';
import { AssetModal } from './components/AssetModal';
import { BackToTop } from './components/BackToTop';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { CERTIFICATION, NAV_ITEMS, PROFILE } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useAssetCheck } from './hooks/useAssetCheck';
import { useReveal } from './hooks/useReveal';

function triggerDownload(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function App() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const [skillFilter, setSkillFilter] = useState('all');
  const [assetModal, setAssetModal] = useState(null);

  useReveal(skillFilter);

  const resumeStatus = useAssetCheck(
    PROFILE.assets.resumePdf.url,
    PROFILE.assets.resumePdf.contentTypePrefix
  );

  const certificateStatus = useAssetCheck(
    PROFILE.assets.certificatePdf.url,
    PROFILE.assets.certificatePdf.contentTypePrefix
  );

  const handleResumeAction = () => {
    const resume = PROFILE.assets.resumePdf;
    if (resumeStatus === 'available') {
      triggerDownload(resume.url, resume.filename);
      return;
    }

    setAssetModal({
      mode: 'missing',
      title: 'Resume PDF Pending Upload',
      message:
        'To keep this portfolio authentic, no placeholder or empty CV file is included. Please add your updated resume PDF to the path below:',
      placePath: resume.placePath,
    });
  };

  const handleViewCertificate = () => {
    const cert = PROFILE.assets.certificatePdf;
    if (certificateStatus === 'available') {
      setAssetModal({
        mode: 'preview',
        title: `${CERTIFICATION.title} — ${CERTIFICATION.organization}`,
        url: cert.url,
        filename: cert.filename,
      });
      return;
    }

    setAssetModal({
      mode: 'missing',
      title: 'Certificate PDF Pending Upload',
      message:
        'To avoid displaying a fake certificate, this viewer waits for your original InAmigos Foundation PDF. Place your verified certificate file at:',
      placePath: cert.placePath,
    });
  };

  const handleDownloadCertificate = () => {
    const cert = PROFILE.assets.certificatePdf;
    if (certificateStatus === 'available') {
      triggerDownload(cert.url, cert.filename);
      return;
    }

    setAssetModal({
      mode: 'missing',
      title: 'Certificate PDF Pending Upload',
      message:
        'Your original Certificate of Appreciation PDF has not been added yet. Place it at the path below to enable instant downloading:',
      placePath: cert.placePath,
    });
  };

  const handleCloseModal = useCallback(() => setAssetModal(null), []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero onResumeAction={handleResumeAction} />
        <About />
        <Education />
        <Skills onFilterChange={setSkillFilter} />
        <Projects />
        <Experience />
        <Certifications
          certificateStatus={certificateStatus}
          onViewCertificate={handleViewCertificate}
          onDownloadCertificate={handleDownloadCertificate}
        />
        <Contact onResumeAction={handleResumeAction} />
      </main>

      <Footer />
      <BackToTop />

      <AssetModal modal={assetModal} onClose={handleCloseModal} />
    </>
  );
}
