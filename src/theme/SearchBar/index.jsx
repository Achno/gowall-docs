import React, {useEffect, useMemo, useRef, useState} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

function search(pages, query) {
  const phrase = query.trim().toLowerCase();
  const terms = phrase.split(/\s+/);
  return pages.flatMap(({title, permalink, text}) => {
    const heading = title.toLowerCase();
    const slug = permalink.split('/').pop().toLowerCase();
    const body = text.toLowerCase();
    if (!terms.every(term => heading.includes(term) || slug.includes(term) || body.includes(term))) {
      return [];
    }

    // Prefer a command's own page over passing mentions in examples.
    const score = (slug === phrase ? 100 : 0) + (heading.includes(phrase) ? 50 : 0)
      + (body.includes(`gowall ${phrase}`) ? 20 : 0) + (slug.includes(phrase) ? 10 : 0)
      + (body.includes(phrase) ? 5 : 0) + Math.min(4, body.split(phrase).length - 1)
      + terms.filter(term => heading.includes(term)).length * 5;
    const match = body.includes(phrase) ? phrase : terms.find(term => body.includes(term));
    const offset = match ? body.indexOf(match) : 0;
    const start = offset > 34 ? text.lastIndexOf(' ', offset - 24) + 1 : 0;
    const snippet = (start ? '…' : '') + text.slice(start, offset);
    const highlight = match ? text.slice(offset, offset + match.length) : '';
    const rest = text.slice(offset + highlight.length, offset + highlight.length + 110);
    return [{title, permalink, snippet, highlight, rest, score}];
  }).sort((a, b) => b.score - a.score).slice(0, 8);
}

export default function SearchBar() {
  const input = useRef(null);
  const [pages, setPages] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const open = Boolean(query.trim());
  const results = useMemo(() => pages && query.trim() ? search(pages, query) : [], [pages, query]);

  function loadIndex() {
    if (pages) return;
    setError(false);
    import('@generated/gowall-search/default/index.json')
      .then(module => setPages(module.default))
      .catch(() => setError(true));
  }

  useEffect(() => {
    function shortcut(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        input.current.focus();
        input.current.select();
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  function close() {
    setQuery('');
    input.current.blur();
  }

  function onKeyDown(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape') close();
    if (!results.length) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      document.getElementById(`search-option-${active}`).click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const next = (active + direction + results.length) % results.length;
      setActive(next);
      document.getElementById(`search-option-${next}`).scrollIntoView({block: 'nearest'});
    }
  }

  return (
    <div className={styles.search} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setQuery('');
    }}>
      <label className={styles.field}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7" />
          <path d="m16 16 5 5" />
        </svg>
        <input ref={input} type="search" role="combobox" aria-label="Search docs and blog"
          placeholder="Search docs" autoComplete="off" spellCheck="false"
          aria-autocomplete="list" aria-expanded={open} aria-controls={open ? 'search-options' : undefined}
          aria-activedescendant={results.length ? `search-option-${active}` : undefined}
          value={query} onFocus={loadIndex} onKeyDown={onKeyDown}
          onChange={event => { setQuery(event.target.value); setActive(0); }} />
        {!query && <kbd aria-hidden="true">Ctrl K</kbd>}
      </label>
      {open && (
        <div key={query} className={styles.popup}>
          <div id="search-options" role="listbox" aria-label="Search results">
            {results.map(({title, permalink, snippet, highlight, rest}, i) => (
              <Link key={permalink} to={permalink} autoAddBaseUrl={false}
                id={`search-option-${i}`} className={styles.result}
                role="option" aria-selected={active === i} tabIndex={-1}
                onMouseMove={() => setActive(i)} onMouseDown={event => event.preventDefault()} onClick={close}>
                <strong>{title}</strong>
                <span>{snippet}{highlight && <mark>{highlight}</mark>}{rest}</span>
              </Link>
            ))}
          </div>
          {!results.length && <div role="status" className={styles.message}>
            {error ? 'Search unavailable. Try again.' : pages ? 'No results found' : 'Searching…'}
          </div>}
        </div>
      )}
    </div>
  );
}
