import { useState } from 'react';
import { FaShareAlt, FaCheck } from 'react-icons/fa';

interface ShareButtonProps {
  url?: string;
  title?: string;
  className?: string;
}

export function ShareButton({ url, title, className }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || window.location.href;
  const shareTitle = title || document.title;

  const handleClick = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      } catch {
        /* usuario canceló o falló — pasamos a copiar */
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard no disponible */
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={copied ? 'Enlace copiado' : 'Compartir artículo'}
      title={copied ? 'Enlace copiado' : 'Compartir artículo'}
      className={`inline-flex items-center gap-2 rounded-pill px-4 py-2 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
        copied
          ? 'bg-brand-accent/10 text-brand-accent-dark'
          : 'bg-brand-surface text-brand-muted hover:bg-brand-primary/10 hover:text-brand-primary'
      } ${className ?? ''}`}
    >
      {copied ? (
        <>
          <FaCheck className="h-4 w-4" aria-hidden="true" />
          Copiado
        </>
      ) : (
        <>
          <FaShareAlt className="h-4 w-4" aria-hidden="true" />
          Compartir
        </>
      )}
    </button>
  );
}

export default ShareButton;
