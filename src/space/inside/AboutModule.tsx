/** The small ledger of the part of the station one is in */
import { ABOUT } from './about';

const short = (n: number) => n.toLocaleString('en', { maximumFractionDigits: 1 });

export default function AboutModule({ part, onClose }: { part: string; onClose: () => void }) {
  const a = ABOUT[part];
  if (!a) return null;
  const rows: [string, string | undefined][] = [
    ['Name means', a.name], ['Launched', a.launched], ['Taken up by', a.carrier], ['Built by', a.builder], ['Belongs to', a.owner],
    ['Size', `${short(a.size[0])} × ${short(a.size[1])} m`], ['Weight', `${short(a.weight)} tonnes`],
  ];
  return (
    <section className="inside-card inside-about" aria-label={`About ${part}`} aria-live="polite">
      <button className="sl-close" onClick={onClose} aria-label="Close">×</button>
      <h3>{part}</h3>
      <p>{a.job}</p>
      <dl>{rows.map(([k, v]) => v && <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
  );
}
