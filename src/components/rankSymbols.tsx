/**
 * The symbols struck on the rank medals: original drawings in a 24×24 box, inked in currentColor.
 * `--cut` is the colour of the coin's field, for the lines engraved into a symbol.
 */
const CUT = 'var(--cut)';

export const RANK_SYMBOLS = {
  // A fool's cap, its two horns drooping under their bells
  cap: (
    <>
      <path d="M6 17c.2-3.600-.6-6.400-2.200-6.800-1.100-.3-1.9.8-2 2.6C1 8 3.200 5.200 6.600 5.400c2.2.2 3.4 1.800 4 3.6.200-2.200.7-4 1.4-5.600.7 1.600 1.2 3.400 1.400 5.600.6-1.8 1.800-3.400 4-3.6C20.800 5.2 23 8 22.200 12.800c-.1-1.8-.9-2.9-2-2.600-1.600.4-2.400 3.200-2.2 6.800z" />
      <path d="M5.4 17.500h13.2" stroke={CUT} strokeWidth="0.900" />
      <circle cx="2.3" cy="14.200" r="2" />
      <circle cx="12" cy="2.800" r="2" />
      <circle cx="21.700" cy="14.200" r="2" />
      <path d="M9.400 17.6C9.2 13.6 8.4 10.400 6.800 8.400M14.6 17.6c.2-4 1-7.200 2.600-9.200" fill="none" stroke={CUT} strokeWidth="0.900" strokeLinecap="round" />
      <path d="M5.4 17.600h13.2v3.600H5.4z" />
      <path d="m6.800 19.4h10.600" fill="none" stroke={CUT} strokeWidth="1.400" strokeDasharray="0.1 2.55" strokeLinecap="round" />
    </>
  ),
  // A candle in a chamberstick, newly lit
  candle: (
    <>
      <path d="M11.2 1.800c2.4 2.4 3.3 4.1 3.3 5.700a3.300 3.300 0 0 1-6.6 0c0-1.600.9-3.300 3.300-5.7z" />
      <path d="M11.2 5.800c.9 1 1.3 1.7 1.300 2.4a1.3 1.300 0 0 1-2.600 0c0-.7.400-1.4 1.300-2.4z" fill={CUT} />
      <path d="M8.600 11.6h5.200v7H8.600z" />
      <path d="M4.400 18.400h13.600c0 2-1.500 3.200-3.400 3.2H7.800c-1.900 0-3.4-1.200-3.400-3.200z" />
      <path d="M17.600 19.400c2.6.200 3.600-1.200 3.1-2.6-.5-1.3-2.4-1.3-2.7 0" fill="none" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" />
    </>
  ),
  // A compass rose, north the longest
  rose: (
    <>
      <path d="m12 12 5.6-5.600-2.500 5.600 2.500 5.600-5.600-2.500-5.600 2.500 2.500-5.600-2.500-5.600z" opacity="0.7" />
      <path d="m12 1 2.500 8.500L23 12l-8.500 2.500L12 23l-2.500-8.500L1 12l8.500-2.5z" />
      <path d="M12 1v11H1l8.500-2.5zM12 23V12h11l-8.500 2.5z" fill={CUT} opacity="0.35" />
      <circle cx="12" cy="12" r="1.500" fill={CUT} />
    </>
  ),
  // A swallow-tailed standard flying from its staff
  banner: (
    <>
      <circle cx="5.400" cy="3" r="1.6" />
      <path d="M4.600 4h1.6v17.200H4.600z" />
      <path d="M6.2 5c3.400-1.800 6 1.200 9.2.6 1.800-.3 3.400-1 4.8-1.800L17.400 9l2.8 5c-1.4.8-3 1.500-4.800 1.800-3.200.6-5.8-2.400-9.2-.6z" />
      <path d="M2.800 20.800h5.2v1.6H2.800z" />
    </>
  ),
  // A book lying open
  book: (
    <>
      <path d="M2.200 5.200c3.600-1.600 7.200-1.100 9.300 1v14.200c-2.400-1.700-5.600-2.1-9.3-.8zM21.800 5.200c-3.600-1.600-7.200-1.100-9.300 1v14.200c2.400-1.700 5.6-2.1 9.300-.8z" />
      <path d="M4.800 8.800c1.600-.4 3.100-.2 4.400.5M4.800 12c1.6-.4 3.1-.2 4.400.5M4.800 15.2c1.6-.4 3.100-.2 4.400.5M14.800 9.3c1.300-.7 2.8-.9 4.4-.5M14.800 12.5c1.300-.7 2.8-.9 4.4-.5M14.800 15.7c1.300-.7 2.800-.9 4.4-.5" fill="none" stroke={CUT} strokeWidth="1" strokeLinecap="round" />
    </>
  ),
  // A globe turning on its stand
  globe: (
    <>
      <circle cx="13" cy="10" r="6.400" />
      <path d="M9 7c1.400-1.400 3.2-1.600 4.400-.8.400 1-.6 1.6-1.4 2.2s.2 2-.8 2.6c-1.4.2-2.6-1.4-2.2-4zM15.6 11.4c1.200-.4 2.6 0 2.8 1-.4 1.4-1.4 2.6-2.6 2.8-.8-.8.2-1.8-.6-2.600z" fill={CUT} />
      <path d="M7.400 2.6a9.400 9.400 0 0 0 0 13.200c3 3 7.4 3.400 10.800 1.200" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" />
      <path d="M11 18h2v2.4h-2z" />
      <path d="M7 22.200c.4-1.600 2.2-2.400 5-2.400s4.600.8 5 2.400z" />
    </>
  ),
  // A temple front
  temple: (
    <>
      <path d="M12 2 22 7H2z" />
      <path d="M3.4 8h17.2v1.800H3.4z" />
      <path d="M4.600 10.4h2.8v7.400H4.600zM10.600 10.4h2.8v7.400h-2.8zM16.600 10.4h2.8v7.400h-2.8z" />
      <path d="M3.400 18.4h17.2v1.6H3.4zM2 20.6h20v1.600H2z" />
      <circle cx="12" cy="5.2" r="1" fill={CUT} />
    </>
  ),
  // A sun in splendour, straight rays and flames by turns
  sun: (
    <>
      <circle cx="12" cy="12" r="5" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <path d="M12 .6 13.500 6h-3z" />
          <path d="M12 3.400c.9 1-.6 1.6.2 2.800l-.9.300c-.8-1.2.9-1.8.7-3.100z" transform="rotate(22.5 12 12)" />
        </g>
      ))}
      <circle cx="12" cy="12" r="3.200" fill="none" stroke={CUT} strokeWidth="0.800" />
    </>
  ),
  // A thunderbolt between two stars
  bolt: (
    <>
      <path d="M14.200 1.400 5.600 13.400h5.2L9.2 22.600l9.400-13h-5.8z" />
      {['translate(5 5.600)', 'translate(19 18)'].map((at) => (
        <path key={at} transform={at} d="M0-3.200.8-.8 3.200 0 .8.8 0 3.2-.8.8-3.2 0-.8-.8z" />
      ))}
    </>
  ),
};

export type RankSymbolId = keyof typeof RANK_SYMBOLS;
