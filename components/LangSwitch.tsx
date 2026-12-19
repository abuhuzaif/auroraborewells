'use client';
// Language button in the header (English <-> Telugu). Also sets <html lang> for the page.
import { useEffect } from 'react';

export default function LangSwitch({ href, label, lang }: { href: string; label: string; lang: string }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <a className="lang" href={href} hrefLang={href === '/te' ? 'te' : 'en'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
      {label}
    </a>
  );
}
