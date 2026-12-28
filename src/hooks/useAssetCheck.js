import { useEffect, useState } from 'react';

/**
 * Safely checks whether an optional public asset (PDF or image) actually exists.
 * Verifies Content-Type so SPA fallback HTML responses (HTTP 200) are not
 * mistakenly treated as present binary files.
 */
export function useAssetCheck(url, expectedContentTypePrefix) {
  const [status, setStatus] = useState(url ? 'checking' : 'missing'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    if (!url) return undefined;

    const controller = new AbortController();
    let active = true;

    async function check() {
      try {
        const res = await fetch(url, {
          method: 'HEAD',
          signal: controller.signal,
          cache: 'no-cache',
        });
        if (!active) return;

        if (!res.ok) {
          setStatus('missing');
          return;
        }

        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        if (expectedContentTypePrefix && !contentType.startsWith(expectedContentTypePrefix)) {
          setStatus('missing');
          return;
        }

        setStatus('available');
      } catch (err) {
        if (!active || err?.name === 'AbortError') return;
        setStatus('missing');
      }
    }

    check();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url, expectedContentTypePrefix]);

  return status;
}
