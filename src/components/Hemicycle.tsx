import type { Party } from '../data/types';

/** Parliament seat chart: seats laid out in concentric half-rings, filled left to right by party, with the total and the majority in the middle. */
export function Hemicycle({ parties, total, majority }: { parties: Party[]; total: number; majority: number }) {
  const rows = 8;
  const inner = 40;
  const outer = 100;
  const rowRadii = Array.from({ length: rows }, (_, i) => inner + ((outer - inner) * i) / (rows - 1));
  const sumR = rowRadii.reduce((a, r) => a + r, 0);
  // Seats per row proportional to radius
  const perRow = rowRadii.map((r) => Math.round((total * r) / sumR));
  perRow[rows - 1] += total - perRow.reduce((a, n) => a + n, 0);

  const seats: { x: number; y: number; angle: number }[] = [];
  rowRadii.forEach((r, i) => {
    const n = perRow[i];
    for (let s = 0; s < n; s++) {
      const angle = Math.PI - (Math.PI * (s + 0.5)) / n;
      seats.push({ x: r * Math.cos(angle), y: -r * Math.sin(angle), angle });
    }
  });
  seats.sort((a, b) => b.angle - a.angle);

  const colours: string[] = [];
  [...parties].sort((a, b) => a.spectrum - b.spectrum).forEach((p) => {
    for (let i = 0; i < p.seats; i++) colours.push(p.color);
  });

  return (
    <svg className="hemicycle" viewBox="-108 -108 216 114" role="img" aria-label={`Seats by party: ${total} seats, ${majority} for a majority`}>
      {seats.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={3.1} fill={colours[i] ?? '#ccc'} stroke="#3a2a14" strokeWidth={0.4} />
      ))}
      <text y={-13} textAnchor="middle" className="hemicycle-total">{total}</text>
      <text y={-4} textAnchor="middle">seats</text>
      <text y={4.5} textAnchor="middle">{majority} for a majority</text>
    </svg>
  );
}
