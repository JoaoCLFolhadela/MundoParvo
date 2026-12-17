import type { ReligionIconId } from '../data/types';

/** Symbols drawn in a 24×24 box centred on 12,12, in the token's ink colour. Original drawings. */
const SYMBOLS: Record<ReligionIconId, React.ReactNode> = {
  // Latin cross
  catholic: <path d="M10.6 4h2.8v4.4H18v2.8h-4.6V20h-2.8v-8.8H6V8.4h4.6z" />,
  // Open book (scripture)
  protestant: (
    <>
      <path d="M4 7.2c2.9-1.1 5.7-.9 7.4.9v10.6c-1.7-1.6-4.5-1.8-7.4-.8z" />
      <path d="M20 7.2c-2.9-1.1-5.7-.9-7.4.9v10.6c1.7-1.6 4.5-1.8 7.4-.8z" />
    </>
  ),
  // Three-barred cross
  christian: (
    <>
      <path d="M10.8 3.5h2.4V20.5h-2.4z" />
      <path d="M9 5.6h6v2H9zM6.5 9.4h11v2.2h-11z" />
      <path d="M7.9 16.4l8-2.6.6 1.8-8 2.6z" />
    </>
  ),
  // Crescent and star
  muslim: (
    <>
      <path d="M14.03 6.28A7 7 0 1 0 14.03 17.72A5.9 5.9 0 1 1 14.03 6.28Z" />
      <path d="M17.6 9.6l.62 1.62 1.73.08-1.35 1.08.46 1.67-1.46-.95-1.45.95.46-1.67-1.35-1.08 1.73-.08z" />
    </>
  ),
  // Eight-spoked wheel, for the many other faiths
  other: (
    <g fill="none" stroke="currentColor" strokeLinecap="round">
      <circle cx="12" cy="12" r="6.6" strokeWidth="1.9" />
      <path d="M12 5.4v13.2M5.4 12h13.2M7.3 7.3l9.4 9.4M16.7 7.3l-9.4 9.4" strokeWidth="1.7" />
      <path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2" strokeWidth="2.4" />
    </g>
  ),
  // An empty ring
  none: <circle cx="12" cy="12" r="5.6" fill="none" stroke="currentColor" strokeWidth="2" />,
};

/** Light slice colours take dark ink, dark ones take cream */
function inkOn(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16);
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum > 0.6 ? '#2b1d12' : '#f6eedb';
}

/** A round token in the slice's colour bearing the faith's symbol: the legend swatch for Religion. */
export function ReligionToken({ icon, color }: { icon: ReligionIconId; color: string }) {
  const ink = inkOn(color);
  return (
    <svg className="faith-token" viewBox="0 0 24 24" aria-hidden style={{ color: ink }}>
      <circle cx="12" cy="12" r="11.2" fill={color} stroke="var(--wood)" strokeWidth="1.2" />
      <g fill={ink}>{SYMBOLS[icon]}</g>
    </svg>
  );
}
