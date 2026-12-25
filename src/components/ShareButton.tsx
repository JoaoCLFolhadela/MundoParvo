import { useEffect, useState } from 'react';

/** Sends the open country's link: the phone's own share sheet, or a copy on a computer. */
export function ShareButton({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: `${name} · Mundo Parvo`, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      /* the share sheet was closed, or copying is blocked: the address bar still has the link */
    }
  };

  return (
    <button className="share-btn" onClick={share} aria-label={`Share the link to ${name}`} title="Share this country's link">
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d={copied ? 'M5 13l4 4L19 7' : 'M12 15V3M8 7l4-4 4 4M8 10H6v11h12V10h-2'} />
      </svg>
      {copied && <span className="share-done" role="status">Link copied</span>}
    </button>
  );
}
