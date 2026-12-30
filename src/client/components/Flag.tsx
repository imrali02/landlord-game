// Simplified SVG state flags (there are no emoji for US state flags).
import { COUNTRIES } from '../../shared/board';
import type { CountryId } from '../../shared/types';

const star = (cx: number, cy: number, R: number, rot = -90) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? R : R * 0.382;
    const a = ((rot + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
};

/** Black-and-gold quarter of the Maryland flag (15 x 10), with the diagonal band's colors swapped. */
function Calvert() {
  const y = (v: number) => Math.min(10, Math.max(0, v)).toFixed(2);
  return (
    <>
      {Array.from({ length: 6 }, (_, i) => {
        const [x1, x2] = [i * 2.5, (i + 1) * 2.5];
        const [y1, y2] = [(x1 * 2) / 3, (x2 * 2) / 3];
        const [base, band] = i % 2 ? ['#000', '#ffc72c'] : ['#ffc72c', '#000'];
        return (
          <g key={i}>
            <rect x={x1} width="2.5" height="10" fill={base} />
            <polygon points={`${x1},${y(y1 - 2)} ${x2},${y(y2 - 2)} ${x2},${y(y2 + 2)} ${x1},${y(y1 + 2)}`} fill={band} />
          </g>
        );
      })}
    </>
  );
}

/** Red-and-white quarter of the Maryland flag (15 x 10): a cross with its colors swapped in each corner. */
function Crossland({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x + 7.5} ${y + 5})`}>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => {
        const [base, cross] = sx === sy ? ['#fff', '#c8102e'] : ['#c8102e', '#fff'];
        return (
          <g key={`${sx},${sy}`} transform={`scale(${sx} ${sy})`}>
            <rect width="7.5" height="5" fill={base} />
            <g fill={cross}>
              <rect width="0.8" height="3.8" />
              <rect width="5.8" height="0.8" />
              <circle cx="1.1" cy="3.1" r="0.8" />
              <circle cx="5" cy="1.1" r="0.8" />
              <path d="M0,2.9 A0.95,0.95 0 0 1 0,4.8 Z" />
              <path d="M5,0 A0.95,0.95 0 0 0 6.9,0 Z" />
            </g>
          </g>
        );
      })}
    </g>
  );
}

function Shapes({ country }: { country: CountryId }) {
  switch (country) {
    case 'ow':
      return (
        <>
          <rect width="30" height="20" fill="#f7f3ea" />
          <circle cx="15" cy="10" r="7" fill="none" stroke="#4a4c52" strokeWidth="2.6" />
          <path d="M10.05,5.05 A7,7 0 0 1 19.95,5.05" fill="none" stroke="#f99e1a" strokeWidth="2.6" />
          <path d="M10.8,14.2 L14.2,10.4 V6.6 M19.2,14.2 L15.8,10.4 V6.6" fill="none" stroke="#4a4c52" strokeWidth="2" />
        </>
      );
    case 'pa':
      return (
        <>
          <rect width="30" height="20" fill="#1d3f94" />
          <path d="M7,15 L8.5,6 L11.5,7.5 L11,15 Z M23,15 L21.5,6 L18.5,7.5 L19,15 Z" fill="#17120f" />
          <path d="M12,5 H18 V11 Q18,14 15,15.5 Q12,14 12,11 Z" fill="#f2c230" />
          <rect x="12" y="5" width="6" height="2.8" fill="#8fc7ee" />
          <rect x="12" y="9.6" width="6" height="1.6" fill="#3f8f46" />
          <path d="M13,4.4 Q15,1.6 17,4.4 Z" fill="#8b5a2b" />
          <path d="M7,15.8 Q15,18.8 23,15.8" stroke="#d6303a" strokeWidth="1.4" fill="none" />
        </>
      );
    case 'oh':
      return (
        <>
          <polygon points="0,0 30,4 25,10 30,16 0,20" fill="#fff" />
          <polygon points="0,0 30,4 28.3,6 0,4" fill="#c8102e" />
          <polygon points="0,8 26.7,8 25,10 26.7,12 0,12" fill="#c8102e" />
          <polygon points="0,20 30,16 28.3,14 0,16" fill="#c8102e" />
          <polygon points="0,0 14,10 0,20" fill="#0a2f6b" />
          <circle cx="5.2" cy="10" r="2.4" fill="#c8102e" stroke="#fff" strokeWidth="1.3" />
        </>
      );
    case 'de':
      return (
        <>
          <rect width="30" height="20" fill="#5b9fc0" />
          <polygon points="15,2 26,10 15,18 4,10" fill="#e8cf9a" />
          <rect x="12.8" y="6.6" width="4.4" height="2.2" fill="#e8792b" />
          <rect x="12.8" y="8.8" width="4.4" height="1.6" fill="#4f9fd0" />
          <rect x="12.8" y="10.4" width="4.4" height="2.2" fill="#fff" />
          <path d="M11.2,12.8 V7.4 M18.8,12.8 V7.4" stroke="#3f7a45" strokeWidth="1.3" />
          <path d="M10.5,13.7 H19.5" stroke="#1d3f94" strokeWidth="0.9" />
        </>
      );
    case 'md':
      return (
        <>
          <Calvert />
          <Crossland x={15} y={0} />
          <Crossland x={0} y={10} />
          <g transform="translate(15 10)">
            <Calvert />
          </g>
        </>
      );
    case 'co':
      return (
        <>
          <rect width="30" height="20" fill="#002868" />
          <rect y="6.67" width="30" height="6.67" fill="#fff" />
          <circle cx="12" cy="10" r="2.9" fill="#ffd700" />
          <path d="M15.38,8.05 A3.9,3.9 0 1 0 15.38,11.95" stroke="#bf0a30" strokeWidth="2.2" fill="none" />
        </>
      );
    case 'ca':
      return (
        <>
          <rect width="30" height="20" fill="#fff" />
          <rect y="16.7" width="30" height="3.3" fill="#b71234" />
          <polygon points={star(5, 4.6, 2.6)} fill="#b71234" />
          <rect x="7.5" y="13.6" width="16" height="1.2" fill="#5a8f3c" />
          <path
            d="M8,9.6 L9.6,7.5 L10.4,6.7 L11.2,7.2 Q13.5,5.6 16,6.6 Q20,5.8 22,8 Q22.8,10 22.4,13.6 H20 L19.4,11.2 H16.4 L15.8,13.6 H13.6 L13.4,11 L12.2,13.6 H10.2 L11.2,10.4 L8.4,10.6 Z"
            fill="#70421f"
          />
        </>
      );
    case 'ny':
      return (
        <>
          <rect width="30" height="20" fill="#002d72" />
          <path d="M9.8,15 V6.6" stroke="#e8c15a" strokeWidth="1.9" />
          <path d="M20.2,15 V6.6" stroke="#f3ead2" strokeWidth="1.9" />
          <path d="M12,6 H18 V11 Q18,14 15,15.2 Q12,14 12,11 Z" fill="#a9d6f5" />
          <circle cx="15" cy="9" r="1.7" fill="#ffc72c" />
          <path d="M12,10 L13.6,9 L15,10.2 L16.4,9 L18,10 V11 Q18,14 15,15.2 Q12,14 12,11 Z" fill="#3f8f46" />
          <path d="M12.4,3.2 L15,4.6 L17.6,3.2 L15.8,5.6 H14.2 Z" fill="#e8c15a" />
          <path d="M7,15.6 Q15,18.8 23,15.6" stroke="#fff" strokeWidth="1.5" fill="none" />
        </>
      );
  }
}

export function Flag({ country, width = 24, className }: { country: CountryId; width?: number; className?: string }) {
  return (
    <svg
      className={`flag ${className ?? ''}`}
      viewBox="0 0 30 20"
      width={width}
      height={(width * 2) / 3}
      role="img"
      aria-label={COUNTRIES[country].name}
      preserveAspectRatio="none"
    >
      <Shapes country={country} />
    </svg>
  );
}
