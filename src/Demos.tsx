import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const files = [
  { name: 'process-scheduling.pdf', location: 'notes / operating-systems', text: 'Linux process scheduling, CPU time, and the run queue.' },
  { name: 'buildx-retro.md', location: 'projects / buildx', text: 'Meeting notes on the search prototype and its demo.' },
  { name: 'weekend-recipes.txt', location: 'personal / cooking', text: 'A recipe for tomato pasta with basil.' },
];
const queries = ['linux scheduling', 'meeting notes', 'tomato pasta'];

export function SearchDemo() {
  const [query, setQuery] = useState(queries[0]);
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hit = tokens.length > 0 && files.find(file =>
    tokens.every(token => `${file.name} ${file.text}`.toLowerCase().includes(token)),
  );

  return (
    <div className="search-demo">
      <div className="search-content">
        <p className="instrument-title">Find it again.</p>
        <label className="search-line">
          <span aria-hidden="true">›</span>
          <span className="sr-only">Search sample files</span>
          <input value={query} onChange={event => setQuery(event.target.value)} autoComplete="off" spellCheck={false} />
        </label>
        <div className="search-result" aria-live="polite" aria-atomic="true">
          {hit ? <>
            <span className="result-icon" aria-hidden="true">↳</span>
            <div><strong>{hit.name}</strong><p>{hit.text}</p><small>{hit.location}</small></div>
          </> : <p>{tokens.length ? 'No match in the sample files.' : 'Type something you remember about a file.'}</p>}
        </div>
        <div className="query-list" aria-label="Example searches">
          {queries.map(example => <button key={example} type="button" aria-pressed={query === example} onClick={() => setQuery(example)}>{example}</button>)}
        </div>
      </div>
    </div>
  );
}

const offerModes = ['Stream', 'Rent', 'Buy'] as const;
type OfferMode = typeof offerModes[number];
const films: { title: string; genre: string; art: string; offers: readonly OfferMode[] }[] = [
  { title: 'After the Rain', genre: 'Drama', art: 'rain', offers: ['Stream', 'Rent'] },
  { title: 'Night Train', genre: 'Thriller', art: 'train', offers: ['Rent', 'Buy'] },
  { title: 'One More Summer', genre: 'Comedy', art: 'summer', offers: ['Stream', 'Buy'] },
];

export function FilmDemo() {
  const [offer, setOffer] = useState<OfferMode>('Stream');
  const reduce = useReducedMotion();
  const visible = films.filter(film => film.offers.includes(offer));

  return (
    <div className="film-demo">
      <div className="film-controls">
        <div className="film-caption"><p>What’s available in India?</p></div>
        <div className="offer-switch" role="group" aria-label="Availability type">
          {offerModes.map(mode => <button type="button" key={mode} aria-pressed={mode === offer} onClick={() => setOffer(mode)}>{mode}</button>)}
        </div>
      </div>
      <div className="film-strip" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map(film => (
            <motion.article key={film.title} className={`film-poster poster-${film.art}`}
              layout={reduce ? false : 'position'}
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : .28 }}
            >
              <div className="poster-art" aria-hidden="true"><span /><span /></div>
              <div className="poster-label"><span>{film.genre}</span><strong>{film.title}</strong></div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      <p className="fixture-note">Illustrative titles and availability. This demo does not check live listings.</p>
    </div>
  );
}

const devices = [
  { name: 'Headphones', type: 'Audio', glyph: '◉' },
  { name: 'Keyboard', type: 'Input', glyph: '⌨' },
  { name: 'Speaker', type: 'Audio', glyph: '▥' },
];

export function BluetoothDemo() {
  const [connected, setConnected] = useState<string[]>([]);

  return (
    <div className="device-demo">
      <div className="device-cap">
        <span><i /> Simulated device scan</span>
        <span aria-live="polite">{connected.length} connected</span>
      </div>
      <ul>
        {devices.map(device => {
          const active = connected.includes(device.name);
          return (
            <li key={device.name} data-connected={active}>
              <span className="device-glyph" aria-hidden="true">{device.glyph}</span>
              <div><strong>{device.name}</strong><span>{device.type} · {active ? 'Connected' : 'Available'}</span></div>
              <button
                type="button"
                aria-label={`${active ? 'Disconnect' : 'Connect'} ${device.name}`}
                onClick={() => setConnected(current => current.includes(device.name)
                  ? current.filter(name => name !== device.name)
                  : [...current, device.name])}
              >{active ? 'Disconnect' : 'Connect'} <span aria-hidden="true">{active ? '−' : '+'}</span></button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
