import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export interface SearchResult {
  id: string;
  name: string;
  /** A small picture before the name */
  icon: ReactNode;
  /** A few words after it */
  note?: string;
  /** Listed, but not to be picked yet */
  shut?: boolean;
}

interface Props {
  /** What it finds, for the button: "Search for a country" */
  label: string;
  placeholder: string;
  /** Said when nothing fits */
  none: string;
  search: (query: string) => SearchResult[];
  onPick: (id: string) => void;
}

/** Find something by name. On a phone only the glass shows until it is pressed. */
export function SearchBox({ label, placeholder, none, search, onPick }: Props) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const found = search(query);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  const close = () => {
    setQuery('');
    setActive(0);
    setOpen(false);
    input.current?.blur();
  };
  const pick = (r: SearchResult) => {
    if (r.shut) return;
    close();
    onPick(r.id);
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
      <button className="search-btn" onClick={() => setOpen(true)} aria-label={label} title={label}>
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
          placeholder={placeholder}
          aria-label={placeholder}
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
          {found.map((r, i) => (
            <li key={r.id} id={`${list}-${r.id}`} role="option" aria-selected={i === active} aria-disabled={r.shut} onClick={() => pick(r)} onMouseMove={() => setActive(i)}>
              {r.icon}
              <span>{r.name}{r.note && <small>{r.note}</small>}</span>
            </li>
          ))}
          {!found.length && <li className="search-none">{none}</li>}
        </ul>
      )}
    </div>
  );
}

const Glass = () => (
  <svg viewBox="0 0 24 24" aria-hidden><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
);
