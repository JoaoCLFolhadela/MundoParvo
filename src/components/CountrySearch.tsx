import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { searchNations, type Nation } from '../data/nations';

/** Find a country by name. On a phone only the glass shows until it is pressed. */
export function CountrySearch({ onPick }: { onPick: (nation: Nation) => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const found = searchNations(query);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  const close = () => {
    setQuery('');
    setActive(0);
    setOpen(false);
    input.current?.blur();
  };
  const pick = (n: Nation) => {
    close();
    onPick(n);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      // Escape here only puts the search away, not the ledger behind it
      e.stopPropagation();
      close();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (found.length) setActive((active + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length);
    } else if (e.key === 'Enter' && found[active]) {
      pick(found[active]);
    }
  };

  return (
    <div className={`search${open ? ' open' : ''}`}>
      <button className="search-btn" onClick={() => setOpen(true)} aria-label="Search for a country" title="Search for a country">
        <Glass />
      </button>
      <div className="search-field">
        <Glass />
        <input
          ref={input}
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onFocus={() => setOpen(true)}
          onBlur={close}
          onKeyDown={onKeyDown}
          placeholder="Find a country"
          aria-label="Find a country"
          role="combobox"
          aria-expanded={found.length > 0}
          aria-controls={list}
          aria-activedescendant={found[active] ? `${list}-${found[active].id}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
        />
      </div>
      {open && query.trim() && (
        // Keeps the focus in the box while a result is pressed
        <ul className="search-results" id={list} role="listbox" onMouseDown={(e) => e.preventDefault()}>
          {found.map((n, i) => (
            <li key={n.id} id={`${list}-${n.id}`} role="option" aria-selected={i === active} onClick={() => pick(n)} onMouseMove={() => setActive(i)}>
              {n.flag ? <img src={n.flag} alt="" /> : <span className="search-noflag" aria-hidden />}
              {n.name}
            </li>
          ))}
          {!found.length && <li className="search-none">No country by that name</li>}
        </ul>
      )}
    </div>
  );
}

const Glass = () => (
  <svg viewBox="0 0 24 24" aria-hidden><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
);
