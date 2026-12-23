/**
 * The crown of a party in government: the ♛ outline from DejaVu Sans (free licence), so it looks the same on every device.
 * Drawn about its own centre, 19 units wide. Takes the fill of what holds it.
 */
const OUTLINE = 'M-8 -3.7Q-9.3 -3.7 -9.5 -5.1Q-9.5 -5.4 -9.3 -5.8Q-9.1 -6.1 -8.7 -6.3Q-8.4 -6.5 -8 -6.5Q-7.6 -6.5 -7.2 -6.3Q-6.8 -6.1 -6.6 -5.8Q-6.5 -5.4 -6.5 -5.1Q-6.5 -4.2 -7.3 -3.9L-4 3.1L-4.7 -6.6Q-5.9 -6.6 -6.1 -7.8Q-6.1 -8.2 -5.9 -8.6Q-5.7 -8.9 -5.3 -9.1Q-5 -9.3 -4.6 -9.3Q-4.2 -9.3 -3.8 -9.1Q-3.4 -8.9 -3.2 -8.6Q-3 -8.2 -3 -7.8Q-3.1 -7.2 -3.7 -6.8L-1.1 3.5L-0.5 -7.7Q-1.4 -8.2 -1.5 -8.8Q-1.5 -9.2 -1.3 -9.6Q-1.1 -9.9 -0.7 -10.1Q-0.3 -10.3 0 -10.3Q0.4 -10.3 0.8 -10.1Q1.2 -9.9 1.4 -9.6Q1.6 -9.2 1.6 -8.8Q1.5 -8.1 0.6 -7.7L1.1 3.5L3.7 -6.6Q3 -7.3 3 -7.8Q3 -8.2 3.2 -8.6Q3.4 -8.9 3.8 -9.1Q4.2 -9.3 4.6 -9.3Q5 -9.3 5.3 -9.1Q5.7 -8.9 5.9 -8.6Q6.1 -8.2 6.1 -7.8Q6 -6.7 4.8 -6.5L3.5 3.1L7 -4Q6.5 -4.5 6.5 -5.1Q6.5 -5.4 6.7 -5.8Q6.9 -6.1 7.2 -6.3Q7.6 -6.5 8 -6.5Q8.4 -6.5 8.7 -6.3Q9.1 -6.1 9.3 -5.8Q9.5 -5.4 9.5 -5.1Q9.3 -3.8 8 -3.8L5.8 2.6V10.3H-6.1V2.6ZM5 5.4V4.3H-5V5.4ZM5 9.5V8.4H-5V9.5Z';

export function CrownShape() {
  return <path d={OUTLINE} />;
}

/** The same crown, sized to the text beside it. */
export function Crown() {
  return <svg className="crown" viewBox="-9.5 -10.5 19 21" aria-hidden="true"><CrownShape /></svg>;
}
