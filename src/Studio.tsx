import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SearchDemo, FilmDemo, BluetoothDemo } from './Demos';
import { projects } from './content/projects';

gsap.registerPlugin(ScrollTrigger);

const [binge, mem, airblued] = projects;
const tools = [
  { project: mem, task: 'Find a file', type: 'Local search', accent: '#d6b0f6', Demo: SearchDemo },
  { project: binge, task: 'Find a film', type: 'Streaming discovery', accent: '#ffb591', Demo: FilmDemo },
  { project: airblued, task: 'Connect a device', type: 'Linux Bluetooth', accent: '#a4dbc5', Demo: BluetoothDemo },
];
export const workbench = tools.map(({ project }) => project);

const symbols: Record<string, string> = {
  mem: 'M16 18.5a5 5 0 1 1 0-10 5 5 0 0 1 0 10Zm3.5-1.5 4 4',
  'your-next-binge': 'M8 10.5h16v11H8zm0 0 2-4h16l-2 4m-11-4 2 4m4-4 2 4',
  airblued: 'M16 6v20l6-6-13-9m7-5 6 6-13 9',
};

function ProjectIcon({ slug }: { slug: string }) {
  return <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d={symbols[slug]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function indexFromHash() {
  return tools.findIndex(({ project }) => `#${project.slug}` === window.location.hash);
}

function Studio({ selected, choose }: { selected: number; choose: (index: number) => void }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference) and (min-width: 800px)', () => {
      gsap.fromTo('.studio-window',
        { rotateX: 10, scale: .965 },
        {
          rotateX: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 92%', end: 'top 28%', scrub: .65 },
        },
      );
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section ref={root} id="work" tabIndex={-1} className="studio shell" aria-labelledby="studio-title">
      <h2 className="sr-only" id="studio-title">Project workspace</h2>
      {tools.map(({ project }) => <span className="studio-anchor" key={project.slug} id={project.slug} tabIndex={-1} />)}
      <div className="studio-window">
        <div className="studio-chrome">
          <span className="window-lights" aria-hidden="true"><i /><i /><i /></span>
          <span>Kunal’s workspace</span>
          <span className="studio-chrome-end">Interactive preview</span>
        </div>
        <div className="studio-body">
          <div className="studio-sidebar" role="group" aria-label="Choose a project">
            <p className="sidebar-title">Projects</p>
            <LayoutGroup>
              {tools.map(({ project, type, accent }, index) => (
                <button key={project.slug} type="button" aria-pressed={selected === index}
                  aria-controls={`preview-${project.slug}`} onClick={() => choose(index)}>
                  {selected === index && <motion.span className="studio-selection"
                    layoutId={reduce ? undefined : 'studio-selection'}
                    transition={{ type: 'spring', stiffness: 390, damping: 34 }} />}
                  <span className="project-icon" style={{ background: accent }}><ProjectIcon slug={project.slug} /></span>
                  <span className="tool-name"><strong>{project.title}</strong><small>{type}</small></span>
                  {selected === index && <span className="tool-indicator" aria-hidden="true">›</span>}
                </button>
              ))}
            </LayoutGroup>
            <p className="sidebar-footer"><span /> All previews use sample data</p>
          </div>
          <div className="studio-stage">
            {tools.map(({ project, Demo, accent }, index) => {
              const active = selected === index;
              return <motion.div
                className="studio-panel" id={`preview-${project.slug}`} key={project.slug}
                inert={!active} aria-hidden={!active} initial={false}
                animate={{ opacity: active ? 1 : 0, x: reduce || active ? 0 : (index < selected ? -16 : 16) }}
                transition={{ duration: reduce ? 0 : .26, ease: [.22, .68, .33, 1] }}
                style={{ zIndex: active ? 1 : 0 }}
              >
                <div className="studio-panel-head">
                  <div>
                    <span className="panel-accent" style={{ background: accent }} />
                    <h3>{project.title}</h3>
                  </div>
                  <a className="pill pill-muted" href={`/work/${project.slug}/`}>
                    Case study <span aria-hidden="true">↗</span><span className="sr-only"> for {project.title}</span>
                  </a>
                </div>
                <Demo />
              </motion.div>;
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const routes = [
  'M500 99C440 155 248 120 165 282',
  'M500 99C520 176 477 220 500 310',
  'M500 99C560 155 752 120 835 282',
];
const satellites = [
  [57, 109], [139, 77], [237, 161], [79, 252], [260, 313], [348, 207], [321, 67],
  [458, 183], [580, 198], [679, 67], [652, 226], [741, 324], [920, 251], [858, 77],
  [943, 109], [406, 310], [597, 321], [73, 350], [933, 353], [551, 45],
];

function ProjectAtlas({ selected }: { selected: number }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo('.atlas-spoke',
        { attr: { 'stroke-dashoffset': 1 } },
        {
          attr: { 'stroke-dashoffset': 0 }, ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 82%', end: 'top 27%', scrub: .45 },
        },
      );
    }, root);
    return () => media.revert();
  }, []);

  return (
    <section className="atlas" ref={root} aria-labelledby="atlas-title">
      <header className="atlas-heading shell">
        <h2 id="atlas-title">Small tools for real problems.</h2>
        <p>Find what you lost, pick something to watch, or connect a device. Pick a project to try it in the workspace.</p>
      </header>
      <div className="atlas-scene">
        <svg viewBox="0 0 1000 390" fill="none" preserveAspectRatio="none" aria-hidden="true">
          <g className="atlas-orbits">
            <ellipse cx="500" cy="179" rx="406" ry="132" />
            <ellipse cx="500" cy="179" rx="480" ry="171" />
            <path d="M57 109 139 77 237 161 321 67M79 252 237 161 348 207 458 183M321 67 500 99 679 67 858 77 943 109M541 138 580 198 652 226 741 324 920 251 858 77M73 350 165 282 260 313 348 207 406 310M597 321 652 226M835 282 933 353" />
          </g>
          {routes.map(route => <path key={route} className="atlas-trace" d={route} />)}
          {routes.map((route, index) => (
            <path key={route} className="atlas-spoke" data-active={selected === index}
              pathLength="1" d={route} stroke={tools[index].accent} />
          ))}
          {satellites.map(([x, y], index) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={index % 4 === 0 ? 5 : 2.5}
              fill={tools[index % tools.length].accent} opacity={index % 3 === 0 ? .58 : .28} />
          ))}
        </svg>
        <span className="atlas-core" aria-hidden="true">
          <svg viewBox="0 0 40 40" fill="none"><path d="M7 21h7l4-10 5 19 5-10h5" /></svg>
        </span>
        <div className="atlas-nodes">
          {tools.map(({ project, task, accent }, index) => (
            <a href={`#${project.slug}`} key={project.slug} className="atlas-node" aria-current={selected === index}>
              <span className="project-icon" style={{ background: accent }}><ProjectIcon slug={project.slug} /></span>
              <strong>{task}</strong>
              <span>{project.title} <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectDesk() {
  const [selected, setSelected] = useState(() => Math.max(0, indexFromHash()));

  useEffect(() => {
    const changeProject = () => {
      const index = indexFromHash();
      if (index !== -1) setSelected(index);
    };
    window.addEventListener('hashchange', changeProject);
    return () => window.removeEventListener('hashchange', changeProject);
  }, []);

  function choose(index: number) {
    setSelected(index);
    history.replaceState(null, '', `#${tools[index].project.slug}`);
  }

  return <>
    <Studio selected={selected} choose={choose} />
    <ProjectAtlas selected={selected} />
  </>;
}
