'use client';
// Animated splash for the installed app: the rig "drills" (shake + dust + glowing bit),
// then a water fountain bursts out of the ground. Shown only when opened as the installed app.
// The inline script in app/layout.tsx decides whether to show it before the page paints.
// Preview in a browser: https://auroraborewells.in/?splash=1
import { useEffect, useState } from 'react';

// fountain drops: [x-spread %, height %, delay s, size px]
const DROPS: [number, number, number, number][] = [
  [30, 88, 1.35, 15], [18, 88, 1.40, 10], [-28, 69, 1.44, 13], [-7, 60, 1.49, 9], [-22, 65, 1.53, 12], [-23, 87, 1.58, 9], [-5, 89, 1.62, 13], [-27, 61, 1.67, 13], [-20, 77, 1.71, 12], [-24, 68, 1.76, 11], [34, 95, 1.80, 15], [-25, 61, 1.85, 10], [5, 73, 1.89, 9], [7, 60, 1.94, 9], [-29, 45, 1.98, 10], [-18, 94, 2.02, 12], [6, 76, 2.07, 15], [14, 61, 2.12, 9], [27, 51, 2.16, 10], [-4, 68, 2.21, 12], [-24, 54, 2.25, 13], [-34, 83, 2.29, 12], [7, 66, 2.34, 10], [-12, 94, 2.38, 15], [34, 46, 2.43, 10], [34, 75, 2.48, 13], [-5, 52, 2.52, 12], [4, 76, 2.56, 15], [16, 49, 2.61, 10], [-4, 63, 2.66, 13], [8, 74, 2.70, 15], [-30, 54, 2.75, 10],
];
// dust bits while drilling: [x px, y px, delay s]
const DUST: [number, number, number][] = [
  [-34, -26, 0.2], [30, -30, 0.3], [-20, -40, 0.45], [38, -18, 0.55], [-40, -12, 0.7],
  [18, -44, 0.8], [-28, -34, 0.95], [34, -36, 1.05], [-12, -30, 1.15], [26, -22, 1.25],
];

export default function Splash() {
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('splash-on')) return;
    const t1 = setTimeout(() => setHiding(true), 3300);
    const t2 = setTimeout(() => html.classList.remove('splash-on'), 3800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const skip = () => {
    setHiding(true);
    setTimeout(() => document.documentElement.classList.remove('splash-on'), 400);
  };

  return (
    <div className={`splash${hiding ? ' out' : ''}`} onClick={skip} aria-hidden="true">
      <div className="sp-brand">
        <svg width="40" height="50" viewBox="0 0 34 42">
          <defs><linearGradient id="spd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b8af0" /><stop offset="1" stopColor="#0a2a5e" /></linearGradient></defs>
          <path d="M17 1C12 10 3 18 3 27a14 14 0 0 0 28 0C31 18 22 10 17 1z" fill="url(#spd)" />
          <path d="M10 28a7 7 0 0 0 7 7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        <b>Aurora <span>Borewells</span></b>
      </div>

      <div className="sp-scene">
        <div className="sp-shake">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero.webp" alt="" />
          {/* glowing bit at the bottom of the pipe */}
          <span className="sp-bit" />
          {/* dust where the pipe enters the ground */}
          <span className="sp-dust">
            {DUST.map(([x, y, d], i) => (
              <i key={i} style={{ '--x': `${x}px`, '--y': `${y}px`, animationDelay: `${d}s` } as React.CSSProperties} />
            ))}
          </span>
        </div>
        {/* water fountain bursting out of the ground */}
        <span className="sp-fount">
          <span className="sp-jet" />
          {DROPS.map(([x, h, d, s], i) => (
            <i key={i} style={{ '--x': `${x}vmin`, '--h': `${(h * 0.4).toFixed(1)}vmin`, animationDelay: `${d}s`, width: s, height: s * 1.3 } as React.CSSProperties} />
          ))}
          <span className="sp-mist" />
          <span className="sp-ring" />
        </span>
      </div>

      <p className="sp-tag">Borewell drilling in Hyderabad</p>
      <span className="sp-load"><i /></span>
    </div>
  );
}
