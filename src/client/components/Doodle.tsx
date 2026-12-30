// Deliberately bad crayon drawings, used in place of emoji.
import type { ReactNode } from 'react';

const INK = '#3a3340';

/** Each doodle is a color fill plus an outline. The fill is drawn slightly off, as if colored in badly. */
const DOODLES: Record<string, { fill: ReactNode; lines: ReactNode }> = {
  '🏠': {
    fill: (
      <>
        <path d="M8,19 L31,18 L32,35 L9,34 Z" fill="#ffd84d" />
        <path d="M3,20 L19,4 L37,18 Z" fill="#e8483f" />
        <path d="M17,25 L24,24 L24,35 L17,35 Z" fill="#a0674b" />
      </>
    ),
    lines: <path d="M8,18 L9,36 L32,35 L31,17 M3,20 L20,4 L37,19 L2,19 M17,35 L16,25 L23,24 L24,36 M27,12 L27,5 L31,5 L31,15" />,
  },
  '🏁': {
    fill: <path d="M9,5 L35,7 L33,22 L10,21 Z" fill="#fff" />,
    lines: (
      <>
        <path d="M8,3 L10,38 M9,5 Q22,1 35,7 L33,23 Q21,18 10,22" />
        <path d="M10,6 h7 v5 h-7 Z M23,6 h6 v5 h-6 Z M17,12 h6 v4 h-6 Z M28,12 h5 v5 h-5 Z" fill={INK} />
      </>
    ),
  },
  '🎁': {
    fill: (
      <>
        <path d="M6,16 L34,15 L33,35 L7,36 Z" fill="#ff8fc0" />
        <path d="M17,15 h6 v20 h-6 Z" fill="#ffd84d" />
      </>
    ),
    lines: <path d="M5,16 L35,14 L34,36 L7,35 Z M17,15 L18,35 M23,15 L22,36 M20,15 Q7,13 10,6 Q16,3 20,15 Q23,2 30,5 Q33,12 20,15" />,
  },
  '💰': {
    fill: <path d="M14,13 Q3,24 7,33 Q20,39 33,33 Q37,23 25,12 Z" fill="#9bd35a" />,
    lines: <path d="M14,12 Q2,25 7,33 Q20,40 33,33 Q38,22 25,12 M12,12 L28,11 M14,11 L11,4 L18,7 L22,3 L28,5 L25,11 M24,20 Q15,17 16,23 Q25,25 23,30 Q18,33 15,29 M20,16 L19,34" />,
  },
  '✈️': {
    fill: <path d="M3,21 Q18,15 36,19 Q38,23 34,25 Q18,27 5,25 Z M15,19 L10,5 L15,5 L24,18 Z M15,25 L9,36 L15,36 L25,25 Z" fill="#8ed0f5" />,
    lines: <path d="M3,21 Q18,15 36,18 Q39,23 34,25 Q18,28 4,25 Z M15,18 L10,4 L15,5 L24,17 M15,26 L9,37 L15,36 L25,26 M4,21 L1,12 L6,13 L10,19 M31,19 L31,23 M20,21 h1 M25,21 h1" />,
  },
  '❓': {
    fill: <circle cx="20" cy="34" r="3" fill="#a45fd0" />,
    lines: <path d="M10,13 Q10,3 21,4 Q33,6 29,16 Q21,19 20,27 M20,34 L21,35" stroke="#a45fd0" strokeWidth="6" />,
  },
  '🔒': {
    fill: <path d="M8,18 L32,17 L33,36 L7,35 Z" fill="#f5b942" />,
    lines: <path d="M7,18 L33,17 L32,36 L8,35 Z M12,18 Q9,3 20,4 Q31,4 27,17 M20,24 L21,30 M19,24 L22,24" />,
  },
  '⚡': {
    fill: <path d="M23,2 L8,22 L18,22 L13,38 L32,16 L21,17 Z" fill="#ffd21f" />,
    lines: <path d="M24,2 L7,22 L18,21 L12,39 L33,15 L21,17 Z" />,
  },
  '💧': {
    fill: <path d="M20,4 Q6,22 9,30 Q19,41 31,30 Q34,21 20,4 Z" fill="#4aa8ee" />,
    lines: <path d="M21,2 Q5,21 9,31 Q20,41 31,30 Q34,20 19,3 M14,26 Q14,31 18,33" />,
  },
  '🏖️': {
    fill: (
      <>
        <path d="M4,17 Q14,2 35,13 Z" fill="#ff7a4d" />
        <path d="M2,33 Q20,27 38,34 L37,38 L3,38 Z" fill="#ffe08a" />
        <circle cx="34" cy="5" r="4" fill="#ffd21f" />
      </>
    ),
    lines: <path d="M4,18 Q13,1 36,13 Z M13,15 L17,6 L25,14 M20,16 L23,33 M2,33 Q20,26 38,34 M27,30 Q31,25 35,30" />,
  },
  '🚓': {
    fill: (
      <>
        <path d="M3,21 L37,20 L36,31 L4,31 Z" fill="#5a9bea" />
        <path d="M10,20 L14,11 L26,11 L31,20 Z" fill="#fff" />
        <path d="M17,6 h7 v5 h-7 Z" fill="#e8483f" />
      </>
    ),
    lines: (
      <>
        <path d="M3,21 L10,20 L14,11 L26,10 L31,20 L37,21 L36,31 L3,30 Z M20,11 L21,20 M17,10 L17,6 L24,5 L24,10" />
        <path d="M7,31 Q11,25 15,31 Q11,38 7,31 M25,31 Q30,25 33,32 Q28,38 25,31" fill="#8a8490" />
      </>
    ),
  },
  '💎': {
    fill: <path d="M10,8 L30,7 L37,17 L20,36 L3,17 Z" fill="#8ce0ea" />,
    lines: <path d="M10,7 L31,8 L38,17 L20,37 L2,17 Z M2,17 L38,16 M10,8 L15,17 L20,36 L26,17 L30,8 M15,17 L20,7 L26,17" />,
  },
  '👑': {
    fill: <path d="M5,32 L3,12 L13,21 L20,7 L27,21 L37,11 L34,32 Z" fill="#ffd21f" />,
    lines: <path d="M5,33 L3,11 L13,21 L20,6 L27,20 L37,11 L35,32 Z M7,27 L33,26" />,
  },
  '🎫': {
    fill: <path d="M4,12 L36,10 L37,29 L3,30 Z" fill="#ffb25c" />,
    lines: <path d="M4,12 L36,10 L35,16 Q31,20 36,24 L37,29 L3,30 L4,24 Q8,21 4,17 Z M26,12 L27,16 M27,20 L26,24 M27,27 L27,29 M10,18 L20,17 M10,23 L19,23" />,
  },
  '🏆': {
    fill: <path d="M11,5 L30,5 Q30,23 20,25 Q10,22 11,5 Z M12,32 h17 v5 h-17 Z" fill="#ffd21f" />,
    lines: <path d="M11,4 L30,5 Q31,23 20,25 Q9,22 11,4 M11,8 Q2,6 5,14 Q8,18 13,18 M30,8 Q39,7 35,15 Q32,18 28,18 M20,25 L21,32 M11,32 L30,31 L30,37 L12,37 Z" />,
  },
  '🎲': {
    fill: <path d="M6,9 L32,6 L35,32 L9,35 Z" fill="#fff" />,
    lines: (
      <>
        <path d="M6,9 L32,5 L35,32 L8,35 Z" />
        <path d="M13,15 l1,1 M27,13 l1,1 M20,20 l1,1 M15,28 l1,1 M29,26 l1,1" strokeWidth="5" />
      </>
    ),
  },
};

export function Doodle({ icon }: { icon?: string }) {
  const d = icon ? DOODLES[icon] : undefined;
  if (!d) return <>{icon}</>;
  return (
    <svg className="doodle" viewBox="0 0 40 40" aria-hidden>
      <g transform="translate(1.6 1.2)">{d.fill}</g>
      <g fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {d.lines}
      </g>
    </svg>
  );
}

const TITLE_COLORS = ['#d62839', '#c85a00', '#d99a00', '#2c7a2f', '#1d5fc4', '#7a3db8', '#c2337f', '#0b7a75'];

/** Text with every letter in a different crayon, none of them quite straight. */
export function CrayonText({ text }: { text: string }) {
  return (
    <span className="crayon-text" role="img" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} style={{ color: TITLE_COLORS[i % 8], transform: `rotate(${[-7, 5, -3, 8, -5, 4, -8, 6][i % 8]}deg)` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** SVG filters that styles.css refers to by id. Rendered once, at the app root. */
export function CrayonFilters() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      {/* Shaky outline, for small pictures and headings. */}
      <filter id="wobble">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      {/* The same for very small pictures, which a bigger shake would make unreadable. */}
      <filter id="wobble-small">
        <feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="1" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="1.8" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      {/* Shaky outline plus specks of paper showing through the wax. */}
      <filter id="crayon">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="9" result="bend" />
        <feDisplacementMap in="SourceGraphic" in2="bend" scale="5" xChannelSelector="R" yChannelSelector="G" result="bent" />
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="2" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.2" result="specks" />
        <feComposite in="bent" in2="specks" operator="in" />
      </filter>
    </svg>
  );
}
