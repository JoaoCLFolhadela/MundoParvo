/**
 * Engraved-style icons for God mode's map layers and their categories. Original drawings in a
 * 24×24 box, inked in currentColor so they take the button's colour (cream at rest, ink when lit).
 *
 * Adding a layer: draw its symbol here under a new id, then name that id in mapModes.ts.
 * A layer without its own drawing falls back to its category's icon.
 */
const ICONS = {
  // The layers around the Earth in space: in orbit, unseen, places
  orbit: (
    <>
      <circle cx="12" cy="12" r="4.6" />
      <path d="M2.6 16.2c2.2 1.6 8.2.4 13.4-2.6s8-6.8 5.4-8.200c-.8-.4-2-.5-3.400-.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="4.2" cy="6.4" r="2" />
    </>
  ),
  field: (
    <>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 5.4c-4.6-3.400-10 .6-10 6.6s5.4 10 10 6.600M12 5.4c4.6-3.4 10 .6 10 6.6s-5.4 10-10 6.6M12 8.6C9.4 6.6 6 8.6 6 12s3.4 5.4 6 3.4M12 8.6c2.6-2 6 0 6 3.4s-3.400 5.4-6 3.400" fill="none" stroke="currentColor" strokeWidth="1.400" />
    </>
  ),
  pin: (
    <>
      <path d="M12 1.8a7.4 7.4 0 0 0-7.4 7.400c0 5.2 7.4 13 7.400 13s7.400-7.800 7.400-13A7.4 7.4 0 0 0 12 1.800z" />
      <circle cx="12" cy="9.2" r="2.8" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A birthday cake with one candle
  cake: (
    <>
      <path d="M12 2.6c1 1.2 1.4 2 1.4 2.700a1.400 1.4 0 0 1-2.800 0c0-.7.4-1.500 1.400-2.700z" />
      <path d="M11.2 7.6h1.6v3.400h-1.6z" />
      <path d="M4.6 12.2h14.800v3c-1.2 0-1.800 1.100-3 1.100s-1.400-1.100-2.2-1.100-1.1 1.100-2.200 1.1-1.4-1.1-2.2-1.1-1 1.100-2.200 1.100-1.800-1.100-3-1.100z" />
      <path d="M4.6 17.4c1.2.4 2 .6 3 .6s1.400-1 2.200-1 1.100 1 2.200 1 1.400-1 2.2-1 1.200 1 2.200 1 1.8-.2 3-.6v3.800H4.6z" />
    </>
  ),
  // A big-bellied man in profile, his belt under the belly
  tape: (
    <>
      <circle cx="10.600" cy="4" r="2.800" />
      <path d="M8.200 7.400h3.400c1.800 0 2.600 1.200 3.600 2.600 2.8 1 5 3.200 5 5.6 0 2.600-2.4 4.2-5.2 4.200V22.400h-3v-4.600h-1v4.600H7.400v-7.2l-.4 1.400-2.400-.6 1-6.200c.3-1.6 1.200-2.4 2.6-2.4z" />
      <path d="M8 16.200c3.4 1.200 8.2.8 11.8-1.4" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.400" />
    </>
  ),
  // A long curved pipe and its smoke
  pipe: (
    <>
      <path d="M13 11h8.800l-.9 7.2c-.3 2.2-1.7 3.4-3.5 3.4s-3.200-1.2-3.500-3.4z" />
      <path d="M12.400 9.400h10v2h-10z" />
      <path d="M14.200 18.400c-3.6 1.200-6-.2-7.2-2.8-.8-1.8-2.2-2.8-5-2.8" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" />
      <path d="M17.600 7.6c-2.6-1.6 1.8-3-.6-5.6M13.4 7.600c-1.4-1.1 1-2.200-.2-3.6" fill="none" stroke="currentColor" strokeWidth="1.300" strokeLinecap="round" />
    </>
  ),
  // A man standing against a measuring rod
  ruler: (
    <>
      <path d="M2.800 2h4.800v20H2.8z" />
      <path d="M4.800 5h2.8M5.8 8h1.8M4.800 11h2.8M5.8 14h1.8M4.800 17h2.8M5.8 20h1.8" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
      <path d="M7.600 3.200h13" fill="none" stroke="currentColor" strokeWidth="1.200" />
      <circle cx="15.400" cy="6.600" r="2.500" />
      <path d="M13.200 9.600h4.400c1.400 0 2.200.8 2.2 2.200v4.4h-1.6v-4h-.4V22h-2v-5.800h-.8V22h-2v-9.8h-.4v4H11v-4.400c0-1.4.8-2.200 2.2-2.200z" />
    </>
  ),
  // A smith's anvil
  anvil: (
    <>
      <path d="M7.6 6.400h14v2.200c-2.6.4-4 1.800-4.6 3.800h-6.400c-.400-2-3.4-3.200-8.200-3.400V7.4z" />
      <path d="M11.600 13h4.800l.6 3.600 2.4 2v2H8.600v-2l2.400-2z" />
    </>
  ),
  // A traveller's case with its handle and straps
  suitcase: (
    <>
      <path d="M8.600 7V4.800c0-.8.600-1.400 1.400-1.4h4c.8 0 1.400.6 1.4 1.4V7" fill="none" stroke="currentColor" strokeWidth="1.700" />
      <path d="M2.600 7.400h18.800v13H2.600z" />
      <path d="M7.400 7.400v13M16.600 7.400v13" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.300" />
    </>
  ),
  // A voting paper going into its box
  ballot: (
    <>
      <path d="M8 2.400h8v8.800H8z" />
      <path d="m9.800 6.400 1.600 1.600 3-3.2" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.3" />
      <path d="M3 12.400h18v9.200H3z" />
      <path d="M6.400 12.600h11.200" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.600" />
    </>
  ),
  // The sign of woman beneath a half-round of seats
  chamber: (
    <>
      {[[2.8, 12.2], [4.4, 7.4], [8.2, 4], [12, 3], [15.8, 4], [19.6, 7.4], [21.2, 12.2]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.700" />
      ))}
      <circle cx="12" cy="11.600" r="3.600" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 15.400v7M8.800 19h6.4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  // A leg of meat on the bone
  drumstick: (
    <>
      <path d="M13.800 2.600c4.200 0 7.600 3.200 7.600 7.200 0 4.6-4 7-8 6.400l-2.200 2.200-4.600-4.6 2.200-2.200c-.6-4.4 1-9 5-9z" />
      <path d="m8.800 16-3.2 3.200" fill="none" stroke="currentColor" strokeWidth="2.400" />
      <circle cx="3.800" cy="18.600" r="1.900" />
      <circle cx="6" cy="20.800" r="1.900" />
    </>
  ),
  // ── Categories ──────────────────────────────────────────────
  // A globe with its meridians
  land: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="8.6" />
      <ellipse cx="12" cy="12" rx="3.8" ry="8.6" />
      <path d="M3.6 9.2h16.8M3.6 14.8h16.8" />
    </g>
  ),
  // Three busts, one before the other two
  people: (
    <>
      <circle cx="12" cy="7" r="3.2" />
      <circle cx="4.9" cy="9.2" r="2.3" />
      <circle cx="19.1" cy="9.2" r="2.3" />
      <path d="M6.6 19.6c0-4.4 2.3-7.6 5.4-7.6s5.4 3.2 5.4 7.6zM1 18.4c0-3.2 1.6-5.4 3.9-5.4 1 0 1.8.3 2.4 1-1.1 1.3-1.8 2.8-2 4.4zM23 18.4c0-3.2-1.6-5.4-3.9-5.4-1 0-1.8.3-2.4 1 1.1 1.3 1.8 2.8 2 4.4z" />
    </>
  ),
  // A stack of coin and one struck coin standing beside it
  economy: (
    <>
      <path d="M2.2 13.2c0-1.2 2.3-2.1 5.1-2.1s5.1.9 5.1 2.1v6.5c0 1.2-2.3 2.1-5.1 2.1s-5.1-.9-5.1-2.1z" />
      <path d="M2.2 13.4c0 1.2 2.3 2.1 5.1 2.1s5.1-.9 5.1-2.1M2.2 16.6c0 1.2 2.3 2.1 5.1 2.1s5.1-.9 5.1-2.1" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.1" />
      <circle cx="15.6" cy="8.6" r="6.9" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.2" />
      <circle cx="15.6" cy="8.6" r="4.4" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
      <path d="m15.6 5.7.85 1.8 1.95.25-1.43 1.35.37 1.95-1.74-.95-1.74.95.37-1.95-1.43-1.35 1.95-.25z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A candle and its flame: belief and the bonds of society, no single creed
  faith: (
    <>
      <path d="M12 2.4c1.9 2.3 2.6 3.9 2.6 5.2a2.6 2.6 0 0 1-5.2 0c0-1.3.7-2.9 2.6-5.2z" />
      <path d="M11.4 10.6h1.2v1.4h-1.2z" />
      <path d="M9.2 12.2h5.6v7.4H9.2z" />
      <path d="M5.4 19.4h13.2c0 1.3-1.1 2.2-2.4 2.2H7.8c-1.3 0-2.4-.9-2.4-2.2z" />
    </>
  ),
  // A loop of prayer beads with a tassel, kept by many faiths
  beads: (
    <>
      <circle cx="12" cy="3.6" r="1.5" /><circle cx="16.6" cy="5" r="1.5" /><circle cx="19.2" cy="9" r="1.5" />
      <circle cx="18.6" cy="13.6" r="1.5" /><circle cx="7.4" cy="5" r="1.5" /><circle cx="4.8" cy="9" r="1.5" />
      <circle cx="5.4" cy="13.6" r="1.5" /><circle cx="15.2" cy="16.6" r="1.5" /><circle cx="8.8" cy="16.6" r="1.5" />
      <circle cx="12" cy="18" r="1.9" />
      <path d="M11.3 19.6h1.4l1.1 3.4h-3.6z" />
    </>
  ),
  // Two swords crossed, points up
  military: (
    <>
      <g>
        <path d="M2.6 2.6 6.1 3.4l10.3 10.3-2.4 2.4L3.4 6.1z" />
        <path d="m12.2 18.4 6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="m15.9 15.6 3.6 3.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20.4" cy="20.1" r="1.5" />
      </g>
      <g transform="matrix(-1 0 0 1 24 0)">
        <path d="M2.6 2.6 6.1 3.4l10.3 10.3-2.4 2.4L3.4 6.1z" />
        <path d="m12.2 18.4 6.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="m15.9 15.6 3.6 3.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="20.4" cy="20.1" r="1.5" />
      </g>
    </>
  ),
  // A crested helmet
  helmet: (
    <>
      <path d="M4.6 21.4v-8.2c0-4.6 3.200-7.6 7.400-7.6s7.400 3 7.4 7.6v8.2h-4.8v-5.8l2-2.400h-3.2v8.200h-2.8v-8.2H7.4l2 2.400v5.8z" />
      <path d="M6.4 6.4C8 3.4 10.2 2 13 2c3.6 0 6.8 2.400 8.2 6.200-2.6-2.400-5.400-3.600-8.4-3.600-2.400 0-4.6.6-6.4 1.8z" />
    </>
  ),
  // A thunderbolt
  energy: <path d="M14 2.2 4.6 13.6h6.2l-1.6 8.2 10.2-12.4h-6.4z" />,
  // An atom: three orbits round a nucleus
  science: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="1.4">
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </g>
      <circle cx="12" cy="12" r="2.1" />
    </>
  ),
  // A lyre on its foot
  culture: (
    <>
      {[undefined, 'matrix(-1 0 0 1 24 0)'].map((m) => (
        <path key={m ?? 'left'} transform={m} d="M6.4 1.8c1.4-.4 2.6.8 2.2 2-.3.8-1.2 1-1.8.7C5.2 7.6 5.4 11.8 9.6 15l-1.4 1.6C3.4 13.4 2.6 8 4.6 3.8c.4-1 1-1.7 1.8-2z" />
      ))}
      <path d="M5.6 7h12.8v1.6H5.6z" />
      <path d="M10 8.6V16M12 8.6V16M14 8.6V16" fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M7.4 15.4h9.2l-1 3.6H8.4zM6 20h12v2.2H6z" />
    </>
  ),

  // A full laurel, open at the top and tied at the foot, round a star: Parvo's seal
  laurel: (
    <>
      {[undefined, 'matrix(-1 0 0 1 24 0)'].map((m) => (
        <g key={m ?? 'left'} transform={m}>
          <path d="M11.33 19.97A8.4 8.4 0 0 1 4.75 7.36" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M8.57 19.27Q5.56 17.52 3.38 20.74Q6.91 22.34 8.57 19.27zM8.57 19.27Q9.83 16.48 6.76 15.05Q5.69 18.26 8.57 19.27zM5.02 16.28Q3.51 13.42 0.22 14.87Q2.21 17.87 5.02 16.28zM5.02 16.28Q7.38 14.71 5.68 12.08Q3.26 14.07 5.02 16.28zM3.6 11.86Q3.82 8.89 0.55 8.41Q0.63 11.72 3.6 11.86zM3.6 11.86Q6.21 11.78 6.17 8.9Q3.31 9.27 3.6 11.86zM4.75 7.36Q6.36 5.17 4.05 3.21Q2.51 5.81 4.75 7.36zM4.75 7.36Q6.8 8.57 8.17 6.31Q5.78 5.21 4.75 7.36zM4.92 7.07Q7.74 6.5 7.51 3.28Q4.44 4.24 4.92 7.07z" />
        </g>
      ))}
      <path d="M12 19l-3.2 4h2.3L12 21.3l.9 1.7h2.3z" />
      <path d="M12 7.4L12.91 9.75L15.42 9.89L13.47 11.48L14.12 13.91L12 12.55L9.88 13.91L10.53 11.48L8.58 9.89L11.09 9.75z" />
    </>
  ),

  // A medallion on its ribbon
  medallion: (
    <>
      <path d="M5.800 2.2h4.400l3 7-3.400 1.6zM18.200 2.2h-4.4l-3 7 3.4 1.600z" />
      <circle cx="12" cy="15.200" r="6.600" stroke="var(--icon-cut, #2b1d12)" strokeWidth="0.800" />
      <path d="M12 11.6l1 2.200 2.4.3-1.8 1.6.5 2.4-2.1-1.2-2.1 1.2.5-2.4-1.8-1.6 2.4-.3z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A victor's podium
  podium: (
    <>
      <path d="M8.6 9.6h6.8v11.4H8.6zM2.6 13.4h6v7.6h-6zM15.4 15.6h6v5.4h-6z" />
      <path d="M12 2.6l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" />
    </>
  ),
  // A singer's microphone under an arc of Europe's stars
  microphone: (
    <>
      <rect x="9.200" y="7.400" width="5.6" height="8.4" rx="2.800" />
      <path d="M6.800 13.4c0 3 2.2 4.800 5.2 4.800s5.2-1.800 5.200-4.800M12 18.200v3M8.400 22h7.200" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" />
      {[[3, 11.6], [4.4, 6.4], [8.2, 2.9], [15.8, 2.9], [19.6, 6.4], [21, 11.6], [12, 2]].map(([x, y]) => (
        <path key={`${x}-${y}`} transform={`translate(${x} ${y})`} d="M0-1.9.5-.6 1.800-.6.800.3 1.100 1.600 0 .8-1.100 1.600-.800.3-1.800-.6-.5-.6z" />
      ))}
    </>
  ),
  // An American football with its laces
  football: (
    <>
      <path d="M4.2 19.8C3 15 4.4 9.6 8 6s9-5 13.8-3.8C23 7 21.6 12.4 18 16s-9 5-13.8 3.8z" />
      <path d="M9.6 14.4l4.8-4.8M10.4 11.6l2 2M11.8 10.2l2 2M9 13l2 2" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  // A bar of squares, its foot still in the wrapper
  chocolate: (
    <>
      <path d="M5.800 2.2h5.4v5H5.8zM12.800 2.200h1.600a3 3 0 0 0 3.800 3.600v1.4h-5.4zM5.8 8.8h5.4v5H5.8zM12.8 8.800h5.4v5h-5.4z" />
      <path d="m4.4 13 2.6 1.6 2.6-1.6 2.400 1.6 2.6-1.6 2.400 1.6 2.6-1.6v8.8H4.400z" stroke="var(--icon-cut, #2b1d12)" strokeWidth="0.800" />
      <path d="M4.400 16.800h15.2v2H4.4z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),

  // A banner on its pole
  banner: (
    <>
      <path d="M5.4 2.6h1.6v19H5.4z" />
      <path d="M7 3.6h12l-2.8 4 2.8 4H7z" />
      <path d="M3.8 21h4.8v1.2H3.8z" />
    </>
  ),
  // A shoot springing from a stack of coin
  growth: (
    <>
      <path d="M12 14.600V8" fill="none" stroke="currentColor" strokeWidth="1.800" />
      <path d="M12 9.600C11.800 5.400 8.600 3 3.8 3.400 4 7.6 7.200 10 12 9.600zM12 7.800c.2-4 3.200-6.400 8.200-5.800-.2 4.200-3.4 6.400-8.200 5.800z" />
      <path d="M4.6 16c0-1.200 3.3-2.100 7.4-2.100s7.400.9 7.400 2.100v4c0 1.2-3.3 2.100-7.4 2.100S4.6 21.2 4.6 20z" />
      <path d="M4.600 16.200c0 1.2 3.300 2.100 7.4 2.100s7.400-.9 7.400-2.100" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.100" />
    </>
  ),
  // A crowd of three
  crowd: (
    <>
      <circle cx="5.6" cy="9" r="2.1" opacity="0.7" />
      <circle cx="18.4" cy="9" r="2.1" opacity="0.7" />
      <path d="M1.4 18.6c.3-3 1.9-4.8 4.2-4.8 1 0 1.9.3 2.6 1M22.6 18.6c-.3-3-1.9-4.8-4.2-4.8-1 0-1.9.3-2.6 1" opacity="0.7" />
      <circle cx="12" cy="7.6" r="2.9" />
      <path d="M6.6 20.4c.4-3.9 2.5-6.3 5.4-6.3s5 2.4 5.4 6.3z" />
    </>
  ),
  // A crescent moon well clear of three towers with their windows lit
  lamps: (
    <>
      <path d="M17.800 1.4a4.600 4.600 0 1 0 5 6.6 4 4 0 0 1-5-6.6z" />
      <path d="M1.8 22V13h4.800v9zm6.2 0V9.600L10.400 7l2.4 2.600V22zm6.2 0v-7.400h6V22z" />
      <path d="M3.200 15h2v1.600h-2zm0 3.400h2V20h-2zm6.200-7.6h2v1.700h-2zm0 4h2v1.700h-2zm0 4h2v1.700h-2zm6.2-2h3.200v1.700h-3.200z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  dots: (
    <>
      <circle cx="12" cy="12" r="2.4" />
      <circle cx="8" cy="10.4" r="1.7" />
      <circle cx="15.8" cy="9.6" r="1.8" />
      <circle cx="14.6" cy="15.2" r="1.7" />
      <circle cx="9" cy="15" r="1.5" />
      <circle cx="11.6" cy="7" r="1.3" />
      <circle cx="4.4" cy="13.4" r="1" />
      <circle cx="19.4" cy="13" r="1.1" />
      <circle cx="17.6" cy="18.6" r="0.9" />
      <circle cx="6.2" cy="5.6" r="0.9" />
      <circle cx="18.6" cy="5" r="0.8" />
      <circle cx="11.4" cy="19.8" r="1" />
      <circle cx="4" cy="19" r="0.7" />
    </>
  ),
  // An hourglass
  hourglass: (
    <>
      <path d="M5.4 2.6h13.2v1.8H5.4zM5.4 19.6h13.2v1.8H5.4z" />
      <path d="M7.4 4.4c0 4 4.2 5.4 4.2 7.6s-4.2 3.6-4.2 7.6M16.6 4.4c0 4-4.2 5.4-4.2 7.6s4.2 3.6 4.2 7.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M9.2 7h5.6c-.6 1.3-1.6 2.2-2.8 2.9-1.2-.7-2.2-1.6-2.8-2.9zM9.2 19.6h5.6c0-1.6-1.2-2.7-2.8-3.3-1.6.6-2.8 1.7-2.8 3.3z" />
    </>
  ),
  // A temple front: a people's institutions
  temple: (
    <>
      <path d="M12 2.4 21.4 6.8H2.6z" />
      <path d="M4 7.8h16v1.6H4z" />
      <path d="M5.4 10.2h2.2v7.6H5.4zM10.9 10.2h2.2v7.6h-2.2zM16.4 10.2h2.2v7.6h-2.2z" />
      <path d="M4 18.6h16v1.4H4zM2.8 20.6h18.4v1.4H2.8z" />
    </>
  ),
  // A happy face
  sun: (
    <>
      <circle cx="12" cy="12" r="10.200" />
      <circle cx="8.400" cy="9.200" r="1.600" fill="var(--icon-cut, #2b1d12)" />
      <circle cx="15.600" cy="9.200" r="1.600" fill="var(--icon-cut, #2b1d12)" />
      <path d="M6.800 13.800c.8 3 2.8 4.600 5.200 4.600s4.400-1.600 5.200-4.600z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A cradle on its rockers
  cradle: (
    <>
      <path d="M4.6 10.4C4.6 6.4 7.8 3.6 12 3.6v6.8z" />
      <path d="M4 10.4h16l-1.6 6.4H5.6z" />
      <path d="M3 19.2c3.6 2 14.4 2 18 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M7 16.6l-.8 3M17 16.6l.8 3" stroke="currentColor" strokeWidth="1.4" />
    </>
  ),
  // Merchant's scales
  scales: (
    <>
      <circle cx="12" cy="3.8" r="1.4" />
      <path d="M11.2 4.6h1.6v15h-1.6zM8 19.4h8v1.8H8z" />
      <path d="M4 7h16v1.4H4z" />
      <path d="M5 8.4 2.6 14M5 8.4 7.4 14M19 8.4 16.6 14M19 8.4 21.4 14" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <path d="M2 14h6c0 1.4-1.3 2.4-3 2.4S2 15.4 2 14zM16 14h6c0 1.4-1.3 2.4-3 2.4s-3-1-3-2.4z" />
    </>
  ),
  // A fir tree
  tree: (
    <>
      <path d="M12 2.2l5 6h-2.4l4 5h-2.8l3.6 5.2H4.6l3.6-5.2H5.4l4-5H7z" />
      <path d="M10.9 18.4h2.2v3.4h-2.2z" />
    </>
  ),
  // A cloud letting fall three slanting drops
  rain: (
    <>
      <path d="M6.6 13.6a3.6 3.6 0 0 1-.4-7.2A5.2 5.2 0 0 1 16 5.4a4.1 4.1 0 0 1 1.6 8.2z" />
      <path d="M8 16.2l-1.4 3.4M12.4 16.2 11 19.6M16.8 16.2l-1.4 3.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  // A compass rose, for the lands you have surveyed
  compass: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 3.6l2.2 8.4h-4.4z" />
      <path d="M12 20.4 9.8 12h4.4z" opacity="0.55" />
      <circle cx="12" cy="12" r="1.2" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A lattice pylon carrying its lines
  pylon: (
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M9.6 21.6 12 2.6l2.4 19M9.6 21.6h4.8" />
      <path d="M4.4 7.2h15.2M6 11.2h12M4.4 7.2v1.6M19.6 7.2v1.6M6 11.2v1.6M18 11.2v1.6" />
      <path d="M10.9 11.2l2.5 4.2M13.1 11.2l-2.5 4.2M11.3 7.2l1.6 4M12.7 7.2l-1.6 4" strokeWidth="1" />
    </g>
  ),
  // One wheel shared out among the sources
  mix: (
    <>
      <path d="M13 2.2a9.800 9.800 0 0 1 8.500 13.6L13 12z" />
      <path d="M20.700 17.400A9.8 9.800 0 0 1 3.6 16.2l8.600-3.6z" opacity="0.55" />
      <path d="M2.800 14.2A9.800 9.800 0 0 1 11 2.200v8.6z" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinejoin="round" />
    </>
  ),

  // ── Parvo: silly stats ──────────────────────────────────────
  // A fool's cap: three drooping points, a bell on each
  parvo: (
    <>
      <path d="M4.6 17.4c.2-4.2 1.4-7.6 3.6-10.4-2.4.4-4.2 1.8-5.4 3.6.4-3.4 2.6-6 6-6.6 1.2 2 2.4 2.8 3.2 2.8s2-.8 3.2-2.8c3.4.6 5.6 3.2 6 6.6-1.2-1.8-3-3.2-5.4-3.6 2.2 2.8 3.4 6.2 3.6 10.4z" />
      <path d="M4 17.4h16v2.8H4z" />
      <path d="M4.6 18.8h14.8" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="0.9" strokeDasharray="1.4 1.4" />
      <circle cx="2.9" cy="11.6" r="1.4" />
      <circle cx="21.1" cy="11.6" r="1.4" />
    </>
  ),
  // A lidded beer tankard with its handle
  tankard: (
    <>
      <path d="M5 6.4h10.4v13.2a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 19.6z" />
      <path d="M4.2 3.4h12v3H4.2z" />
      <path d="M15.4 9h2.4a2 2 0 0 1 2 2v4.4a2 2 0 0 1-2 2h-2.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 9.4v8.8M12.4 9.4v8.8" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  // A wine goblet, half full
  goblet: (
    <>
      <path d="M6.6 2.8h10.8c.4 4.8-1.4 8.6-5.4 9.2-4-.6-5.8-4.4-5.4-9.2z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 6.8h10c-.4 2.8-2 4.6-5 5-3-.4-4.6-2.2-5-5z" />
      <path d="M11.2 11.8h1.6v6.6h-1.6z" />
      <path d="M7.4 19.6c1-.9 2.8-1.4 4.6-1.4s3.6.5 4.6 1.4v1.4H7.4z" />
    </>
  ),
  // A square-shouldered spirit bottle beside a small glass
  bottle: (
    <>
      <path d="M7.2 1.8h3.6v3.4h-3.6z" />
      <path d="M7.6 5.2h2.8v1.6c2 .5 3.2 1.6 3.2 3.4v10a1.4 1.4 0 0 1-1.4 1.4H5.8a1.4 1.4 0 0 1-1.4-1.4v-10c0-1.8 1.2-2.9 3.2-3.4z" />
      <path d="M6 12.2h6v4.6H6z" fill="var(--icon-cut, #2b1d12)" />
      <path d="M15.4 14.2h6l-.9 7.4h-4.2z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16.2 18h4.4l-.4 3h-3.6z" />
    </>
  ),
  // A steaming cup on its saucer
  cup: (
    <>
      <path d="M4.400 10h12.200v4.600a5 5 0 0 1-5 5h-2.2a5 5 0 0 1-5-5z" />
      <path d="M16.400 11.200h1.400a2.600 2.600 0 0 1 0 5.200h-2" fill="none" stroke="currentColor" strokeWidth="1.700" />
      <path d="M3 21.200h15" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" />
      <path d="M8 2.600c-1.400 1.800 1.400 3 0 5M12.600 2.600c-1.400 1.800 1.400 3 0 5" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" />
    </>
  ),
  // A milk churn with its lid and handles
  churn: (
    <>
      <path d="M8 2.400h8v2.400H8z" />
      <path d="M9 4.800h6v2.400c2.200 1 3.400 2.600 3.400 4.800v9.600H5.600V12c0-2.200 1.200-3.800 3.400-4.800z" />
      <path d="M6 11C3 10 3 6.600 6.400 6.600M18 11c3-1 3-4.400-.4-4.400" fill="none" stroke="currentColor" strokeWidth="1.400" />
      <path d="M6 14.400h12M6 18.600h12" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
    </>
  ),
  // A dish under its cover: the food group
  cloche: (
    <>
      <path d="M3.5 16.5c0-4.8 3.8-8.5 8.5-8.5s8.5 3.7 8.5 8.5z" />
      <circle cx="12" cy="6" r="1.4" />
      <path d="M2 18h20v1.8H2z" />
    </>
  ),
  // Two glasses touching: the drinks group
  glasses: (
    <>
      <path d="M2.8 5.2l7-1.4.9 4.9c.4 2.2-.8 4-2.6 4.4s-3.7-.7-4.3-2.8z" />
      <path d="M21.2 5.2l-7-1.4-.9 4.9c-.4 2.2.8 4 2.6 4.4s3.7-.7 4.3-2.8z" />
      <path d="M7.1 12.6l1.4-.3 1.1 6.2 2 .5v1.4l-6 1.2-.3-1.4 2.6-1.1zM16.9 12.6l-1.4-.3-1.1 6.2-2 .5v1.4l6 1.2.3-1.4-2.6-1.1z" />
    </>
  ),
  // A round teapot: spout, handle and knob
  teapot: (
    <>
      <path d="M4.4 13.2c0-3.6 3-6 7-6s7 2.4 7 6c0 3.4-2.4 6-7 6s-7-2.6-7-6z" />
      <path d="M8.4 7.6c.6-1.4 1.6-2 3-2s2.4.6 3 2z" />
      <circle cx="11.4" cy="4.4" r="1.1" />
      <path d="M4.8 11.4 1.6 8.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 9.8c2.4-.6 4 .6 4 2.6s-1.6 3.4-4.2 3.6" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="M5.8 20.4h11.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M6.6 12.6h9.6" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
    </>
  ),
  // A woolly sheep in profile
  sheep: (
    <>
      {[[9.6, 9.6, 3.6], [14, 8.8, 3.8], [18, 10.6, 3.6], [18.2, 14, 3.2], [14.4, 14.8, 3.8], [10, 14, 3.6]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
      ))}
      <circle cx="13.800" cy="11.800" r="4" />
      <path d="M8.6 17h1.6v5H8.6zM11.4 17h1.6v5h-1.600zM15.800 17h1.600v5h-1.6zM18.4 16h1.600v6h-1.600z" />
      <path d="M2 9.6c.4-2 2-3.200 3.800-3.2s3 1.400 3 3.2l-.8 4.4c-.4 1.2-1.200 1.800-2.4 1.6l-1.8-.6C2.600 14.4 2 13.2 2 11.8z" stroke="var(--icon-cut, #2b1d12)" strokeWidth="0.900" />
      <path d="M7.200 7.800c1.800-.4 3 .2 3.6 1.600-1.400.8-2.8.6-3.8-.4z" />
      <circle cx="4.600" cy="10" r="0.700" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A burger: bun, patty, bun
  burger: (
    <>
      <path d="M3.4 10.4C3.8 6.2 7.4 4 12 4s8.2 2.2 8.6 6.4z" />
      <path d="M2.6 12.2h18.8v2.6H2.6z" />
      <path d="M3.4 16.4h17.2v1.2a2.4 2.4 0 0 1-2.4 2.4H5.8a2.4 2.4 0 0 1-2.4-2.4z" />
      <path d="M8 7.2h.01M12 6.2h.01M15.6 7.4h.01" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
  // A bright star and two small ones over a dark hill
  stars: (
    <>
      <path d="M9 2.6c.7 4 2 5.3 5.6 6-3.6.7-4.9 2-5.6 6-.7-4-2-5.3-5.6-6 3.6-.7 4.9-2 5.6-6Z" />
      <path d="M18 3c.3 1.8.9 2.4 2.6 2.8-1.7.4-2.3 1-2.6 2.8-.3-1.8-.9-2.4-2.6-2.8 1.7-.4 2.3-1 2.6-2.8Z" />
      <circle cx="17.6" cy="12.8" r="1.2" />
      <path d="M2.4 21.4c2.800-3.6 6-4.6 9.600-3 3.200-2.4 6.600-1.800 9.600 3Z" />
    </>
  ),
  // A little island with a palm
  island: (
    <>
      <path d="M4.6 18.4c1.4-2.6 4.2-3.8 7.4-3.8s6 1.2 7.4 3.8z" />
      <path d="M12.6 15c.2-3.4-.4-6.4-1.8-8.6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10.8 6.4C8.6 5 6 5.2 4.2 7c2.4-.4 4.4.2 6.6-.6zM10.8 6.4c1.4-2 4-2.8 6.4-2-2.2.4-4 1.4-6.4 2zM10.8 6.4c2.6-.4 5 .8 6.2 3-1.8-1.2-3.8-1.8-6.2-3zM10.8 6.4c-2 .6-3.4 2.4-3.6 4.6 1-2 2.2-3.4 3.6-4.6z" />
      <path d="M2 20.6c1.6-1 3-1 4.6 0s3 1 4.6 0 3-1 4.6 0 3 1 4.6 0" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
  // Two wedding rings, linked, with a small stone on one
  rings: (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="8.8" cy="14" r="5" />
        <circle cx="15.2" cy="14" r="5" />
      </g>
      <path d="M7.4 7.6 8.8 5.4l1.4 2.2-1.4 1.2z" />
    </>
  ),
  // A dove in flight, wing raised from its back, an olive sprig in its beak
  dove: (
    <>
      <path d="M1.600 18.800 6 13.6c1.2-1.400 2.800-2.200 4.800-2.4h3c.4-2.4 1.8-3.8 3.8-3.8 1.600 0 2.8 1 3.200 2.4l1.6.9-1.9.7c-.4 4.6-3.900 7.600-8.9 7.600H8.2L3.400 22l.8-3z" />
      <path d="M8.600 13.400C5.400 10 4.6 6 5.800 1.8c1.400 2 2.6 2.600 4 3-.2-.9 0-1.7.2-2.4 3.600 2.6 5.2 6.400 4.4 11z" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
      <circle cx="17.800" cy="9.800" r="0.700" fill="var(--icon-cut, #2b1d12)" />
      <path d="M21.6 10.800c.2 2.200-.4 4-1.800 5.600" fill="none" stroke="currentColor" strokeWidth="0.900" strokeLinecap="round" />
      <path d="M21.6 12.800c.8-.9 1.6-.9 2.200-.4-.6.9-1.3 1-2.2.4zM20.800 15c1-.2 1.700.2 2 .9-.9.4-1.600.1-2-.9z" />
    </>
  ),
  // A judge's gavel over its block
  gavel: (
    <>
      <g transform="rotate(-45 10 8)">
        <rect x="5.4" y="5.2" width="9.2" height="5.6" rx="0.8" />
        <rect x="4" y="4.2" width="1.9" height="7.6" rx="0.5" />
        <rect x="14.1" y="4.2" width="1.9" height="7.6" rx="0.5" />
      </g>
      <path d="M12.2 10.2l7.2 7.2" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="2.8" y="19" width="10" height="2.2" rx="0.4" />
    </>
  ),
  // A saint with joined hands before a golden disc
  halo: (
    <>
      <circle cx="12" cy="8" r="6.800" fill="none" stroke="currentColor" strokeWidth="1.300" />
      <circle cx="12" cy="8.400" r="3.300" />
      <path d="M4.400 22c.4-5.6 3.4-9.400 7.600-9.400s7.2 3.800 7.600 9.400z" />
      <path d="M12 13.400c1.6 2 2 4.2 1.6 6.2h-3.2c-.4-2 0-4.200 1.6-6.2z" fill="var(--icon-cut, #2b1d12)" />
      <path d="M12 14.6v5" fill="none" stroke="currentColor" strokeWidth="0.800" />
    </>
  ),
  // A calendar leaf on its rings, one day marked
  calendar: (
    <>
      <path d="M3.6 5.4h16.8v15.2a1.2 1.2 0 0 1-1.2 1.2H4.8a1.2 1.2 0 0 1-1.2-1.2z" />
      <path d="M7.6 2.6v4.6M16.4 2.6v4.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M3.6 9.4h16.8" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.1" />
      <path d="M7 12.6h.01M10.4 12.6h.01M13.8 12.6h.01M17.2 12.6h.01M7 15.6h.01M10.4 15.6h.01M17.2 15.6h.01M7 18.6h.01M10.4 18.6h.01M13.8 18.6h.01" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="m13.8 14.2.5 1 1.1.2-.8.8.2 1.1-1-.5-1 .5.2-1.1-.8-.8 1.1-.2z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A physician's cross
  mortar: (
    <>
      <path d="M8.600 2.4h6.8a1 1 0 0 1 1 1v4.200h4.200a1 1 0 0 1 1 1v6.8a1 1 0 0 1-1 1h-4.2v4.200a1 1 0 0 1-1 1H8.600a1 1 0 0 1-1-1v-4.2H3.4a1 1 0 0 1-1-1V8.600a1 1 0 0 1 1-1h4.200V3.400a1 1 0 0 1 1-1z" />
    </>
  ),
  // An open book
  book: (
    <>
      <path d="M2.8 5.2c3.4-1.4 6.4-.9 8.6.9v14c-2.2-1.6-5.2-2-8.6-.8zM21.2 5.2c-3.4-1.4-6.4-.9-8.6.9v14c2.2-1.6 5.2-2 8.6-.8z" />
      <path d="M5.4 8.6c1.4-.3 2.8-.1 4 .5M5.4 11.8c1.4-.3 2.8-.1 4 .5M14.6 9.1c1.2-.6 2.6-.8 4-.5M14.6 12.3c1.2-.6 2.6-.8 4-.5" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  // A dagger, point down
  dagger: (
    <>
      <circle cx="12" cy="3.6" r="1.8" />
      <path d="M11 5h2v4h-2zM6.6 8.6h10.8v2.2H6.6zM9.6 10.8h4.8L13.4 18 12 22l-1.4-4z" />
    </>
  ),
  // A house with its door
  house: (
    <>
      <path d="M2.6 11.4 12 3.2l9.4 8.2-1.4 1.6-1-.9V21H5v-8.9l-1 .9z" />
      <path d="M10 21v-5.600a2 2 0 0 1 4 0V21z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A workshop chimney and its smoke
  chimney: (
    <>
      <path d="M3 21v-7l5 2.600V14l5 2.600V8h4l1 13z" />
      <circle cx="15.200" cy="5" r="2" /><circle cx="18.400" cy="3.800" r="2.300" /><circle cx="20.800" cy="6" r="1.600" />
    </>
  ),
  // An open eye: the observer
  eye: (
    <>
      <path d="M12 5.4c4.800 0 8.400 3.400 10.400 6.600-2 3.200-5.600 6.600-10.400 6.600S3.600 15.200 1.600 12C3.600 8.800 7.200 5.400 12 5.400z" />
      <circle cx="12" cy="12" r="4.300" fill="var(--icon-cut, #2b1d12)" />
      <circle cx="12" cy="12" r="2.200" />
    </>
  ),
  // A crown: God mode
  crown: (
    <>
      <path d="M3.200 7.400 7.600 11 12 4.200 16.400 11l4.400-3.600-1.800 9.200H5z" />
      <path d="M5 18.200h14v2.400H5z" />
      <circle cx="3.200" cy="6.200" r="1.500" /><circle cx="12" cy="3.200" r="1.600" /><circle cx="20.800" cy="6.200" r="1.500" />
    </>
  ),
  // A treasury front, a coin in its gable
  bank: (
    <>
      <path d="M12 1.8 22 8H2z" />
      <circle cx="12" cy="5.7" r="1.4" fill="var(--icon-cut, #2b1d12)" />
      <path d="M4 9h16v1.5H4zM5 11.5h2.6V18H5zM10.7 11.5h2.6V18h-2.6zM16.4 11.5H19V18h-2.6zM4 19h16v1.5H4zM2.5 21h19v1.4h-19z" />
    </>
  ),
  // A cooling tower and its steam
  cooling: (
    <>
      <path d="M7 10h10c-1.6 3.6-.9 7.4 1.6 11.6H5.4C7.9 17.4 8.6 13.6 7 10z" />
      <path d="M8.4 16.2h7.2" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.1" />
      <circle cx="10" cy="6.6" r="2" /><circle cx="13.6" cy="4.6" r="2.6" /><circle cx="16.8" cy="6.8" r="1.6" />
    </>
  ),
  // A work case struck through
  idle: (
    <>
      <path d="M8.600 7V5.200c0-.8.600-1.400 1.4-1.400h4c.8 0 1.4.6 1.4 1.4V7" fill="none" stroke="currentColor" strokeWidth="1.700" />
      <path d="M2.400 7.400h19.200v13.4H2.400z" />
      <path d="m8 9.800 8 8.600M16 9.800l-8 8.600" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="2.600" strokeLinecap="round" />
    </>
  ),
  // A sack of coin, tied at the neck
  sack: (
    <>
      <path d="M8.200 2.600c1.200.8 2.400-.4 3.800-.4s2.600 1.200 3.800.4L14 7h-4z" />
      <path d="M9.200 7.400h5.600v1.400H9.2z" />
      <path d="M9.600 9.400h4.800c4 2.400 6.200 6 5.800 8.800-.4 2.400-2.6 3.600-8.2 3.600s-7.800-1.200-8.2-3.600c-.4-2.8 1.8-6.400 5.8-8.800z" />
      <circle cx="12" cy="15.600" r="3.500" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.2" />
      <path d="M12 13.800v3.600" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.200" strokeLinecap="round" />
    </>
  ),
  // A coin swelling into a balloon and rising: prices going up
  balloon: (
    <>
      <path d="M12 1.6a7.600 7.6 0 0 1 7.600 7.600c0 3.800-4 7-6.400 8.400h-2.4C8.400 16.200 4.400 13 4.400 9.200A7.600 7.600 0 0 1 12 1.600z" />
      <circle cx="12" cy="9.200" r="4.6" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.1" />
      <path d="M14.2 7.400a3 3 0 1 0 0 3.600M8 8.600h4.400M8 10.200h4.400" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" strokeLinecap="round" />
      <path d="M10.800 17.4 10 20M13.200 17.400 14 20" fill="none" stroke="currentColor" strokeWidth="0.9" />
      <path d="M9.400 19.800h5.200l-.5 2.800H9.900z" />
    </>
  ),
  // A coin slipped into an open hand
  bribe: (
    <>
      <circle cx="13.400" cy="6.200" r="4.600" />
      <circle cx="13.400" cy="6.200" r="2.500" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
      <path d="M1.600 13.4h3.800v8.600H1.600z" />
      <path d="M6.4 14.200c2-1.400 4-1.6 6-.6l2.6.2c1.6.2 1.6 2.200 0 2.400l-3.8.2 4.6.6 4.600-2.800c1.6-.8 2.8 1 1.600 2.200l-5.2 4.200c-.8.600-1.600.8-2.600.6L6.4 20z" />
    </>
  ),
  // A pistol over a stack of coin
  cannon: (
    <>
      <path d="M2 3h18.400l1 1.200v3.400H13.2l-1 2.400H8.800l-1.400 5.400H3.200l1.600-7.8H2z" />
      <path d="M12.6 7.600c0 2-1 3-2.800 3" fill="none" stroke="currentColor" strokeWidth="1.100" />
      <path d="M11.400 14.6c0-1.1 2.4-2 5.4-2s5.4.9 5.4 2v5.400c0 1.100-2.400 2-5.4 2s-5.400-.9-5.400-2z" />
      <path d="M11.400 14.8c0 1.100 2.4 2 5.400 2s5.400-.9 5.400-2M11.400 17.6c0 1.100 2.4 2 5.400 2s5.400-.9 5.4-2" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
    </>
  ),
  // The globe cut along its meridians into hours, one of them lit
  meridians: (
    <>
      <circle cx="12" cy="12" r="9.400" fill="none" stroke="currentColor" strokeWidth="1.600" />
      <path d="M12 2.6c-7.2 4.4-7.200 14.400 0 18.800M12 2.600c7.2 4.4 7.200 14.400 0 18.800M12 2.6v18.800" fill="none" stroke="currentColor" strokeWidth="1.200" />
      <path d="M12 2.6c7.2 4.4 7.2 14.4 0 18.8z" />
    </>
  ),
  // Two clocks showing different hours
  clocks: (
    <>
      <circle cx="8.400" cy="8.400" r="6.800" />
      <path d="M8.400 4.400v4h-3" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="15.600" cy="15.600" r="7" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.200" />
      <path d="M15.600 11.400v4.2l2.800 2" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Banknotes taking wing
  flyingMoney: (
    <>
      <path d="M7 10.600h10v7.600H7z" />
      <circle cx="12" cy="14.400" r="2.200" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.200" />
      {[undefined, 'matrix(-1 0 0 1 24 0)'].map((m) => (
        <path key={m ?? 'left'} transform={m} d="M6.200 14.4C3 13.4 1 10.2.8 5.4c1.6 1.4 2.8 1.800 4.200 1.8-.8-.7-1.200-1.5-1.3-2.4 3 .8 5 2.800 5.800 4.8H6.200z" />
      ))}
    </>
  ),
  // A mountain with its snow cap, and a height mark beside it
  summit: (
    <>
      <path d="M1.800 20.500 9.400 6.500l7.600 14z" />
      <path d="m7.300 10.400 2.100 1.700 2.100-1.700" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.300" />
      <path d="M20.200 6.200v14.300M18 8.600l2.200-2.600 2.200 2.600" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // Two arms pointing opposite ways on a post
  signpost: (
    <>
      <path d="M11 2.500h2v19h-2z" />
      <path d="M4 4.500h12.500l3 2.700-3 2.700H4zM20 12h-12.500l-3 2.700 3 2.700H20z" />
      <path d="M8 21h8v1.400H8z" />
    </>
  ),
  // A motorway running to the horizon, its middle line broken
  road: (
    <>
      <path d="M8.200 3h7.600L22 21H2z" />
      <path d="M12 4.800v2.400M12 10v3.200M12 16v3.800" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.700" />
    </>
  ),
  // Rails and sleepers running to the horizon
  track: (
    <>
      <path d="M8.600 2.500 4.400 21.500M15.400 2.500l4.200 19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M7.400 5.500h9.200M6.200 10h11.600M5 15h14M3.800 20h16.400" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" />
    </>
  ),
  // A unicorn's head in profile, horn first
  unicorn: (
    <>
      <path d="M7 21.500c.2-4 1.400-6 3.200-7.600-1.400.8-3 1.400-4.600 1.800l-2-2.600 6.200-5 .6-3.400 2.200 2.400c4.400.4 7 3.800 7.4 8.400.2 2.400 0 4.4-.4 6z" />
      <path d="M11.600 6.200 5.200 1.200l3.800 6.600z" />
      <circle cx="10.600" cy="9.600" r="1" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A tall house of business with its flag and lit windows
  tower: (
    <>
      <path d="M6 7h12v14.500H6zM3.500 21h17v1.600h-17z" />
      <path d="M11.300 1.500h1.4V7h-1.4zM12.700 1.800h4.500l-1.3 1.400 1.3 1.400h-4.5z" />
      <path d="M8.600 9.600h2v2.200h-2zM13.400 9.600h2v2.200h-2zM8.600 14h2v2.200h-2zM13.400 14h2v2.200h-2zM10.800 18h2.400v3.500h-2.4z" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A suitcase with a coin before it: money from visitors
  till: (
    <>
      <path d="M5.600 6V4.400c0-.7.5-1.2 1.2-1.2h3.400c.7 0 1.2.5 1.2 1.2V6" fill="none" stroke="currentColor" strokeWidth="1.600" />
      <path d="M1.800 6.400h13.400v12H1.800z" />
      <circle cx="16.200" cy="15.600" r="6" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.400" />
      <path d="M18.400 13.600c-2.200-1.400-4.200.2-4.2 2s2 3.4 4.200 2M12.600 14.800h3.600M12.600 16.600h3.2" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.200" strokeLinecap="round" />
    </>
  ),
  // A barrel on end with its two hoops
  barrel: (
    <>
      <path d="M6.200 2.500h11.6c2 3 2.700 6.2 2.7 9.500s-.7 6.500-2.7 9.500H6.200c-2-3-2.7-6.2-2.7-9.500s.7-6.500 2.7-9.500z" />
      <path d="M4.400 7.400h15.200M4.400 16.600h15.200" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.500" />
      <circle cx="12" cy="12" r="1.600" fill="var(--icon-cut, #2b1d12)" />
    </>
  ),
  // A banded chest with its lock: what people own
  chest: (
    <>
      <path d="M3 11V9.5C3 6.5 5.2 4.5 8 4.5h8c2.800 0 5 2 5 5V11zM3 12.500h18v8H3z" />
      <path d="M7 5v15.500M17 5v15.500" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.200" />
      <path d="M10.400 10h3.200v4.600h-3.200z" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1" />
    </>
  ),
  // A mushroom cloud
  blast: (
    <>
      <path d="M7 11.500c-2.600 0-4.400-1.500-4.400-3.4 0-1.800 1.500-3 3.300-3 .6-1.800 2.500-3 4.600-2.600 1-.9 3.200-1 4.400.2 2-.4 3.800.6 4.200 2.3 1.600.2 2.600 1.4 2.600 3.1 0 1.9-1.800 3.400-4.400 3.400-1 .8-2.400.8-3.500.2v1.6h-3.600v-1.6c-1.100.6-2.400.5-3.200-.2z" />
      <path d="M10.2 13.3h3.600c-.2 2.8.4 4.6 1.4 6H8.800c1-1.4 1.6-3.200 1.4-6zM3 20h18v1.800H3z" />
    </>
  ),
  // Two speech bubbles
  speech: (
    <>
      <path d="M2.5 3.5h13v9h-6l-4 4v-4h-3z" />
      <path d="M17.500 8.5h4v9h-2.500v3.500l-3.500-3.500h-5v-3h7z" />
    </>
  ),
  // Two hills with a river winding out between them
  hills: (
    <>
      <path d="M1.500 14 8 4.500 13 12l2.800-3.500 6.700 5.500z" />
      <path d="M12 14.500c-4 1.6 3 2.700 0 4.300-1.600.9-4 1.2-5 2.700" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" />
    </>
  ),
  // A thermometer beside a little sun
  thermometer: (
    <>
      <path d="M6 4.500a2.500 2.500 0 0 1 5 0v9.200a4.500 4.500 0 1 1-5 0z" />
      <path d="M8.500 8v9" fill="none" stroke="var(--icon-cut, #2b1d12)" strokeWidth="1.400" strokeLinecap="round" />
      <circle cx="17.500" cy="8" r="3" />
      <path d="M17.500 2v1.6M17.500 12.400V14M22.500 8h-1.600M21 4.500l-1.1 1.100M21 11.500l-1.1-1.100" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" />
    </>
  ),
} satisfies Record<string, React.ReactNode>;

export type LayerIconId = keyof typeof ICONS;

export function LayerIcon({ id, className }: { id: LayerIconId; className?: string }) {
  return (
    <svg className={`layer-icon${className ? ` ${className}` : ''}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      {ICONS[id]}
    </svg>
  );
}
