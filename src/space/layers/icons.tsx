/*
 * Original line drawings for the menu around the Earth: one per seal and one per row.
 * Kept here rather than in components/LayerIcons so they load only on the way out.
 */
const PATHS = {
  // The seals
  orbit: <><circle cx="12" cy="12" r="4.2" /><ellipse cx="12" cy="12" rx="10" ry="4.4" transform="rotate(-24 12 12)" /><circle cx="20.2" cy="7.3" r="1.7" fill="currentColor" stroke="none" /></>,
  unseen: <><circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" /><path d="M10.5 9C7 3.5 2.5 6.5 2.5 12s4.5 8.5 8 3M13.5 9C17 3.5 21.500 6.5 21.5 12s-4.500 8.500-8 3" /></>,
  places: <><path d="M12 2.500c-3.600 0-6 2.700-6 6 0 4.200 6 10.500 6 10.500s6-6.300 6-10.500c0-3.300-2.400-6-6-6z" /><circle cx="12" cy="8.500" r="2.200" /><path d="M6 21.500c3.500 1 8.500 1 12 0" /></>,
  look: <><circle cx="12" cy="12" r="9.500" /><path d="M12 2.500a9.500 9.500 0 0 1 0 19c3-2.500 4.500-5.800 4.500-9.500S15 5 12 2.500z" fill="currentColor" stroke="none" /></>,
  // In orbit
  sats: <><path d="M9.200 9.200l5.600 5.600M12 8l4 4-4 4-4-4z" /><path d="M2.500 6.500l4-4 3.500 3.500-4 4zM14 18l4-4 3.500 3.500-4 4zM4 20a5 5 0 0 0 5-1" /></>,
  junk: <><path d="M4 7l5-3 2 5-4 2zM14 4l6 2-4 4zM6 15l5 1-2 5-4-2zM15 13l5 3-3 4-4-3z" /></>,
  // Unseen
  belts: <><circle cx="12" cy="12" r="3.200" /><path d="M7.500 7C2 8 2 16 7.500 17c-2-3-2-7 0-10zM16.500 7C22 8 22 16 16.500 17c2-3 2-7 0-10z" /></>,
  shield: <><path d="M10 3C5 5 3 8.500 3 12s2 7 7 9M10 3c4 1 8 3 11.500 3M10 21c4-1 8-3 11.500-3" /><circle cx="11" cy="12" r="3.200" /></>,
  aurora: <><path d="M3 6c3-3 6 2 9 0s6-3 9 0M5 8v7M9 8v10M13 7v7M17 6.500v9M20 7.500v5" /><path d="M2.500 21.500c5-3 14-3 19 0" /></>,
  // Places
  spaceports: <><path d="M12 2.500c3 2.500 3.500 7 2 12h-4c-1.500-5-1-9.500 2-12zM10 14.500l-3 3v-5l2.500-2M14 14.500l3 3v-5l-2.500-2M12 17.500v4" /><circle cx="12" cy="8" r="1.400" /></>,
  telescopes: <><path d="M3.500 10.500L17 4l3 6-13.500 5zM11 13.500L7.500 21.500M11 13.500l4.500 8M5 9.800l2.500 5.500" /></>,
  incidents: <><path d="M12 2.500l2.200 5.800 5.800-2-3 5.500 5 3.500-6.200 1 .7 6.200-4.500-4.500-4.500 4.500.7-6.200-6.200-1 5-3.500-3-5.500 5.800 2z" /></>,
  // Looks
  atlas: <><circle cx="12" cy="12" r="9.500" /><path d="M2.500 12h19M12 2.500c-6 5.500-6 13.500 0 19M12 2.500c6 5.500 6 13.500 0 19" /></>,
  natural: <><circle cx="12" cy="12" r="9.500" /><path d="M7 5l4 1 1 3-3 2-1 3-3-2M13 14l4-1 2 3-3 4-2-2z" /></>,
  clouds: <path d="M6.500 18a4 4 0 0 1-.3-8 6 6 0 0 1 11.6-1 4.500 4.500 0 0 1-.3 9z" />,
  seasons: <><path d="M12 2.500v19M4 7l16 10M20 7L4 17M9.500 3.500L12 6l2.500-2.500M9.500 20.500L12 18l2.500 2.500" /></>,
  daynight: <><circle cx="12" cy="12" r="9.500" /><path d="M12 2.500a9.500 9.500 0 0 0 0 19z" fill="currentColor" stroke="none" /></>,
  night: <path d="M15 3a9.500 9.500 0 1 0 6 13.500A8 8 0 0 1 15 3z" />,
};
export type SpaceIconId = keyof typeof PATHS;

export function SpaceIcon({ id }: { id: SpaceIconId }) {
  return (
    <svg className="space-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {PATHS[id]}
    </svg>
  );
}
