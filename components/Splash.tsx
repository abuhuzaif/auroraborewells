'use client';
// Full-screen poster shown when the installed app is opened (not in the normal browser).
// The inline script in app/layout.tsx decides whether to show it, before the page paints,
// so there is no flash. Here we only hide it after 2.2 s (or on tap).
// Preview in a browser: open https://auroraborewells.in/?splash=1
import { useEffect, useState } from 'react';

export default function Splash() {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('splash-on')) return;
    const t1 = setTimeout(() => setHiding(true), 2200);
    const t2 = setTimeout(() => html.classList.remove('splash-on'), 2700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const skip = () => {
    setHiding(true);
    setTimeout(() => document.documentElement.classList.remove('splash-on'), 400);
  };

  return (
    <div className={`splash${hiding ? ' out' : ''}`} onClick={skip} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/splash.webp" alt="" fetchPriority="high" />
    </div>
  );
}
