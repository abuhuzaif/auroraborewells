// Home page hero picture with a looping, realistic animation on top (10 s):
// drilling – the turning bit goes down through top soil, murrum and hard rock
// while dust clouds rise from the bore mouth; when it reaches groundwater,
// water gushes out, sprays in arcs and spreads over the ground.
// Positions are % of the picture; distances use cqw (1% of the picture width).
// `mini` renders a small copy (header): drop sizes scale with the picture too.
import Image from 'next/image';

// spray drops: [x cqw, up cqw, delay s, duration s, size px]
const SPRAY: [number, number, number, number, number][] = [
  [-7.1, 8.7, 0.34, 1.28, 5.0], [12.4, 7.4, 0.61, 1.01, 2.0], [14.1, 6.1, 0.17, 1.24, 4.8], [-7.4, 14.3, 0.92, 1.08, 3.3], [8.8, 10.6, 0.78, 1.32, 2.1],
  [-3.2, 16.1, 0.54, 1.15, 3.0], [3.5, 12.9, 0.56, 1.27, 2.2], [-4.3, 15.9, 1.07, 1.24, 4.3], [-3.2, 10.9, 0.99, 0.99, 4.8], [5.4, 15.1, 0.60, 1.04, 3.5],
  [1.9, 6.8, 0.86, 1.35, 3.5], [2.4, 12.7, 0.63, 1.16, 3.0], [-3.9, 7.1, 0.42, 1.32, 3.0], [4.8, 6.9, 1.11, 0.98, 3.3], [-10.7, 9.5, 1.08, 1.33, 3.2],
  [-14.5, 7.1, 1.06, 1.12, 3.1], [-14.1, 4.9, 0.67, 1.10, 3.2], [2.3, 9.0, 1.02, 1.20, 2.1], [-3.8, 6.0, 0.41, 1.30, 5.0], [2.2, 7.3, 0.78, 1.31, 3.4],
  [-13.6, 5.9, 0.18, 1.07, 4.3], [9.3, 11.7, 0.37, 1.14, 2.8], [-6.7, 5.9, 0.86, 1.02, 3.0], [-13.0, 7.7, 0.31, 1.08, 4.9], [-3.3, 6.4, 0.11, 0.91, 3.3],
  [-2.5, 6.9, 0.34, 1.04, 4.8], [8.2, 6.4, 0.20, 0.98, 3.1], [-9.7, 8.5, 0.89, 0.93, 4.8], [7.8, 5.1, 0.92, 0.98, 4.1], [14.5, 7.2, 0.89, 1.01, 2.5],
  [12.5, 9.6, 0.59, 1.16, 3.6], [-8.4, 11.2, 1.16, 1.04, 4.1], [-2.4, 15.3, 1.17, 1.06, 3.0], [3.0, 6.3, 0.09, 1.27, 4.3], [8.3, 13.2, 0.82, 1.22, 3.4],
  [13.3, 3.8, 0.03, 1.20, 2.1], [11.0, 10.5, 0.87, 1.11, 2.7], [5.9, 7.2, 1.10, 1.19, 2.1], [-8.1, 11.2, 1.07, 1.25, 3.9], [4.8, 15.0, 0.46, 1.18, 4.5],
  [-3.7, 7.6, 1.05, 1.22, 2.3], [-2.6, 9.1, 1.13, 1.23, 3.4], [-14.9, 4.1, 0.52, 1.21, 3.1], [-5.0, 15.3, 0.39, 1.01, 4.5], [-13.6, 6.9, 0.29, 1.21, 4.1],
  [-14.2, 6.4, 0.52, 1.18, 2.8], [-10.5, 9.1, 0.12, 1.34, 2.6], [12.4, 10.6, 0.85, 0.91, 3.5], [-6.9, 9.0, 0.54, 1.35, 4.8], [-2.8, 9.1, 0.54, 1.30, 3.1],
  [-9.2, 12.4, 0.52, 1.28, 2.9], [6.9, 10.1, 0.27, 1.26, 4.5], [13.4, 3.4, 0.70, 0.94, 4.7], [-3.6, 11.0, 0.63, 1.14, 3.5], [3.6, 7.0, 0.35, 1.19, 2.0],
  [-10.5, 5.5, 0.12, 1.27, 3.1], [2.3, 6.0, 0.59, 1.21, 4.0], [-1.9, 8.4, 0.43, 1.01, 2.6], [-11.3, 8.0, 0.09, 1.27, 2.6], [-11.3, 8.6, 0.76, 1.19, 2.1],
];
// dust clouds while drilling: [x cqw, rise cqw, delay s, size cqw]
const PUFFS: [number, number, number, number][] = [
  [-1.1, 7.4, 0.00, 5.7], [-0.5, 5.1, 0.20, 4.2], [-3.6, 8.4, 0.40, 5.1], [0.9, 8.0, 0.60, 3.8], [-1.5, 6.1, 0.80, 4.7], [1.6, 6.8, 1.00, 5.8], [-2.6, 6.3, 1.20, 3.6],
];

export default function HeroArt({ alt, mini = false }: { alt: string; mini?: boolean }) {
  return (
    <div className={mini ? 'ha ha-mini' : 'ha'}>
      <Image src="/hero.webp" alt={alt} width={617} height={422} priority={!mini} sizes={mini ? '200px' : '(max-width: 860px) 100vw, 620px'} />
      <span className="ha-fx" aria-hidden="true">
        <span className="ha-bore" />
        <span className="ha-bit" />
        <span className="ha-glow" />
        <span className="ha-mouth ha-drill">
          {PUFFS.map(([x, r, d, s], i) => (
            <i key={i} style={{ '--x': `${x * 2.4}cqw`, '--r': `${r}cqw`, '--s': `${s * 1.7}cqw`, animationDelay: `${d}s` } as React.CSSProperties} />
          ))}
        </span>
        <span className="ha-mouth ha-water">
          <span className="ha-wet" />
          <span className="ha-mist" />
          <span className="ha-core" />
          <span className="ha-core c2" />
          {SPRAY.map(([x, y, d, t, s], i) => (
            <i key={i} style={{ '--vx': `${x}cqw`, '--vy': `${y}cqw`, animationDelay: `${d}s`, animationDuration: `${t}s` } as React.CSSProperties}>
              <b style={{ width: mini ? `${s * 0.3}cqw` : s * 1.8, height: mini ? `${s * 0.3}cqw` : s * 1.8, animationDelay: `${d}s`, animationDuration: `${t}s` }} />
            </i>
          ))}
          <span className="ha-foam" />
        </span>
      </span>
    </div>
  );
}
