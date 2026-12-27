import { Component, useEffect, useState, type ReactNode } from 'react';

const MISSING = 'atlas:missing';

/**
 * Around a part that is fetched on the way (or all of the atlas): when it can't be had, usually because a new
 * version has been put online since this page was opened, the rest carries on. Without it everything would vanish
 */
export class Catch extends Component<{ onFail?: () => void; fallback?: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    window.dispatchEvent(new Event(MISSING));
    this.props.onFail?.();
  }
  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children;
  }
}

function Reload() {
  return (
    <button className="rank-toast missing" onClick={() => location.reload()}>
      <span>
        <small>Part of the atlas couldn’t be loaded</small>
        <strong>Reload</strong>
      </span>
    </button>
  );
}

/** Among the banners, once a part has failed */
export function MissingToast() {
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    const on = () => setMissing(true);
    window.addEventListener(MISSING, on);
    return () => window.removeEventListener(MISSING, on);
  }, []);
  return <div className="rank-toast-slot" role="status">{missing && <Reload />}</div>;
}

/** Instead of an empty page */
export const Lost = () => <div className="lost"><Reload /></div>;
