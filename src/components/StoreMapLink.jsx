import { useEffect, useState } from 'react';

// Search words per browser language, so the map results are local and relevant.
// Add a language by adding one line.
const QUERIES = {
  en: 'camera store',
  pt: 'loja de fotografia',
  es: 'tienda de fotografía',
  fr: 'magasin photo',
  de: 'Fotogeschäft',
  it: 'negozio di fotografia',
};

const mapUrl = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export default function StoreMapLink() {
  // Starts in English (what the static HTML ships), then switches once the browser language is known.
  const [href, setHref] = useState(mapUrl(QUERIES.en));

  useEffect(() => {
    const lang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    setHref(mapUrl(QUERIES[lang] ?? QUERIES.en));
  }, []);

  return (
    <a className="btn btn-primary" href={href} target="_blank" rel="noopener">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
      Find camera stores near me
    </a>
  );
}
