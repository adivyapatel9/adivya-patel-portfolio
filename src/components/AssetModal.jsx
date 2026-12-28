import { useEffect, useRef } from 'react';
import { Download, ExternalLink, FileWarning, X } from 'lucide-react';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

export function AssetModal({ modal, onClose }) {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const isOpen = Boolean(modal);

  useEffect(() => {
    if (!isOpen) return undefined;

    const triggerEl = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Place initial focus on the close button for predictable keyboard dismissal
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (!focusables.length) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !panelRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !panelRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (triggerEl && typeof triggerEl.focus === 'function' && triggerEl.isConnected) {
        triggerEl.focus();
      }
    };
  }, [isOpen]);

  if (!modal) return null;

  const isPreview = modal.mode === 'preview';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="asset-modal-title"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        className={`modal-panel${isPreview ? '' : ' modal-panel--compact'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 id="asset-modal-title" className="modal-title">
            {modal.title}
          </h3>
          <button
            ref={closeBtnRef}
            type="button"
            id="asset-modal-close"
            className="mobile-drawer__close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {isPreview ? (
            <iframe
              src={modal.url}
              title={modal.title}
              className="modal-pdf-viewer"
            />
          ) : (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--status-amber)' }}>
                <FileWarning size={19} aria-hidden="true" />
                <span style={{ fontWeight: 500, fontSize: '0.94rem' }}>
                  File not yet added to this site
                </span>
              </div>
              <p>{modal.message}</p>
              <code className="modal-code-path">{modal.placePath}</code>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-tertiary)' }}>
                Once placed at that path, this button will automatically open or download your real PDF — no code edits required.
              </p>
            </>
          )}
        </div>

        <div className="modal-footer">
          {isPreview && (
            <>
              <a
                href={modal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm"
              >
                <ExternalLink size={15} />
                <span>Open in New Tab</span>
              </a>
              <a
                href={modal.url}
                download={modal.filename}
                className="btn btn--primary btn--sm"
              >
                <Download size={15} />
                <span>Download PDF</span>
              </a>
            </>
          )}
          <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
