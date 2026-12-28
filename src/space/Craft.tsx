/** Our own drawings of the five craft met on the climb (ids in STEP_IDS), flat and outlined like the atlas */
const FLAME = '#ffb347';
const DARK = '#26324c';
const CANVAS = '#eadfc3';

const DRAWINGS: Record<string, React.ReactNode> = {
  balloon: (
    <>
      <path d="M-13 8-6 24M13 8 6 24" stroke="#e6f0ff" fill="none" />
      <ellipse cy="-10" rx="24" ry="27" fill="#2f5fc4" />
      <ellipse cy="-10" rx="10" ry="27" fill="#f3d27a" />
      <path d="M-22 1Q0 9 22 1" stroke="#f3d27a" strokeWidth="3" fill="none" />
      <path d="M-8 24H8L6 35H-6Z" fill="#a5713a" />
    </>
  ),
  sounding: (
    <>
      <path d="M0 12V28" stroke="#e6f0ff" />
      <circle cy="-10" r="22" fill="#eef6ff" />
      <circle cx="-7" cy="-18" r="5" fill="#bcd8ff" stroke="none" />
      <path d="M-3 12H3L0 8Z" fill="#bcd8ff" />
      <path d="M-6 28H6V36H-6Z" fill="#55e6e6" />
    </>
  ),
  wright: (
    <>
      <path d="M-30-12V9M-16-12V9M16-12V9M30-12V9M0 13-6 24M0 13 6 24M-14 26H14" stroke="#e6f0ff" fill="none" />
      <path d="M-42-16H42V-10H-42ZM-42 7H42V13H-42Z" fill={CANVAS} />
      <circle cy="-1" r="4" fill="#f3d27a" />
      <path d="M-22-6V4M22-6V4" stroke="#c9a24a" strokeWidth="3" />
    </>
  ),
  v2: (
    <>
      <path d="M-6 20 0 42 6 20Z" fill={FLAME} />
      <path d="M0-36 7-22 9-4V18H-9V-4L-7-22Z" fill="#dfe7f2" />
      <path d="M-9 6-18 26-9 21ZM9 6 18 26 9 21ZM-9-4H0V8H-9ZM0 8H9V18H0Z" fill={DARK} />
    </>
  ),
  saturn: (
    <>
      <path d="M-7 29 0 43 7 29Z" fill={FLAME} />
      <path d="M0-39V-32" stroke="#e6f0ff" />
      <path d="M0-33 4-24H-4ZM-4-24H4L6-10H-6ZM-6-10H6L9 0H-9ZM-9 0H9V28H-9Z" fill="#fff" />
      <path d="M-9 0H9V5H-9ZM-9 16H0V28H-9ZM-9 20-15 32-9 30ZM9 20 15 32 9 30Z" fill={DARK} />
    </>
  ),
};

export function Craft({ id }: { id: string }) {
  return (
    <svg className="craft-art" viewBox="-44 -44 88 90" aria-hidden stroke="#04121a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {DRAWINGS[id]}
    </svg>
  );
}
