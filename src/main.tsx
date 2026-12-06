import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { SearchDemo, FilmDemo, BluetoothDemo } from './Demos';
import CaseStudy from './CaseStudy';
import { projects, type Project } from './content/projects';
import { caseStudies } from './content/caseStudies';
import { achievements } from './content/achievements';
import './styles.css';

const email = 'kunalwagh916@gmail.com';
const github = 'https://github.com/Kaiser879';
const [binge, mem, airblued] = projects;
const workbench = [mem, binge, airblued];

function Mark() {
  return <svg className="mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
    <circle cx="22" cy="22" r="21" />
    <path d="M11 23h6l3-9 4 16 3-8h6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>;
}

function ScopeArt() {
  return <svg className="scope-art" viewBox="0 0 640 500" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
    <g stroke="currentColor">
      <circle cx="516" cy="139" r="39" /><circle cx="516" cy="139" r="67" /><circle cx="516" cy="139" r="94" />
      <circle cx="516" cy="139" r="126" /><circle cx="516" cy="139" r="158" /><circle cx="516" cy="139" r="191" />
      <path d="M516 0v342M316 139h324M373 277 627 24" strokeDasharray="3 5" />
      <path d="M0 407h68l49-47h73M455 435h185M26 85h54M53 58v54" />
      <circle cx="117" cy="360" r="4" fill="currentColor" /><circle cx="516" cy="139" r="5" fill="currentColor" />
    </g>
  </svg>;
}

function Header({ home }: { home: boolean }) {
  return <>
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="site-header shell">
      <a className="brand" href="/"><Mark /><span>Kunal Wagh<small>SOFTWARE DEVELOPER</small></span></a>
      <nav className="nav-links" aria-label="Main navigation">
        <a href={`${home ? '' : '/'}#work`}>Work</a>
        <a href={`${home ? '' : '/'}#about`}>About</a>
        <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  </>;
}

function ProjectLinks({ project }: { project: Project }) {
  return <div className="project-links flex flex-wrap items-center gap-x-5 gap-y-1">
    <a className="project-link-primary" href={`/work/${project.slug}/`}>Read case study <span aria-hidden="true">↗</span><span className="sr-only"> for {project.title}</span></a>
    {project.repositoryUrl && <a href={project.repositoryUrl}>Source code <span aria-hidden="true">↗</span><span className="sr-only"> for {project.title}</span></a>}
  </div>;
}

function Footer() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied.');
    } catch {
      setCopyStatus('Could not copy the address. You can select it or open the email link.');
    }
  }

  return <footer className="footer" id="contact" tabIndex={-1}>
    <div className="shell">
      <p className="mono footer-kicker">04 / CONTACT</p>
      <h2>Let’s make<br />something <em>useful.</em></h2>
      <div className="footer-actions">
        <a href={`mailto:${email}`}>{email} <span aria-hidden="true">↗</span></a>
        <button type="button" onClick={copyAddress}>Copy address</button>
        <p role="status">{copyStatus}</p>
      </div>
      <div className="footer-bottom mono flex flex-wrap items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-3"><Mark /> KUNAL WAGH</a>
        <a href={github}>GITHUB ↗</a>
        <a href="#top">BACK TO TOP ↑</a>
      </div>
    </div>
  </footer>;
}

function Home() {
  return <main id="content" tabIndex={-1}>
    <section className="hero shell" aria-labelledby="intro">
      <div className="hero-copy">
        <p className="hero-label mono"><span /> INDEPENDENT SOFTWARE WORKBENCH</p>
        <h1 id="intro">Software for<br />the everyday<br /><em>mess.</em></h1>
        <p className="intro-text">I’m Kunal, a developer and CSE student in Mumbai. I build tools for finding files, wrangling Bluetooth, and picking something to watch.</p>
        <a className="hero-cta" href="#work"><span aria-hidden="true">↓</span> Explore the work</a>
      </div>
      <div className="hero-display" id="mem" tabIndex={-1}>
        <ScopeArt />
        <div className="bench-label mono"><span>FIELD TEST / 01</span><span>LOCAL FILE SEARCH</span></div>
        <SearchDemo />
        <div className="bench-footer">
          <p className="mono">TYPE TO TRY IT · SAMPLE FILES</p>
          <a href="/work/mem/">How mem works <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section id="work" className="work shell" aria-labelledby="work-title" tabIndex={-1}>
      <header className="work-heading">
        <div><p className="mono section-label">01 / PROJECTS</p><h2 id="work-title">Selected work.</h2></div>
        <nav aria-label="Project index" className="work-index">
          {workbench.map((project, index) => (
            <a key={project.slug} href={`#${project.slug}`}>{String(index + 1).padStart(2, '0')} <strong>{project.title}</strong></a>
          ))}
        </nav>
      </header>
      <div className="mem-note">
        <div><h3>mem</h3><p>{mem.summary}</p></div>
        <ProjectLinks project={mem} />
      </div>
    </section>

    <section className="film-section" id="your-next-binge" aria-labelledby="binge-title" tabIndex={-1}>
      <div className="shell film-layout">
        <header className="film-heading">
          <p className="mono section-label">02 / TV DISCOVERY</p>
          <h2 id="binge-title">Tonight, in <em>India.</em></h2>
          <p><strong>Your Next Binge.</strong> A Fire TV app that puts local streaming availability first.</p>
          <ProjectLinks project={binge} />
        </header>
        <FilmDemo />
      </div>
    </section>

    <section className="air-section shell" id="airblued" aria-labelledby="air-title" tabIndex={-1}>
      <header className="air-heading">
        <p className="mono section-label">03 / LINUX SYSTEMS</p>
        <h2 id="air-title">AirBlued<span>.</span></h2>
        <p>{airblued.summary}</p>
      </header>
      <div className="air-bench">
        <div className="air-diagram" aria-hidden="true">
          <div className="air-symbol">ᛒ</div>
          <span>TERMINAL</span><i /><span>D-BUS</span><i /><span>BLUETOOTHD</span>
        </div>
        <BluetoothDemo />
      </div>
      <ProjectLinks project={airblued} />
    </section>

    <section className="about-section shell" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="about-copy">
        <p className="mono section-label">FIELD NOTES / MUMBAI, INDIA</p>
        <h2 id="about-title">A little about me.</h2>
        <p>I’m a first-year CSE (AI &amp; ML) student at MIT Mumbai. I’m curious about Linux systems, local-first search, and where AI helps with tasks people already do.</p>
        <p>I like working on the parts you notice when things go wrong: a search with no results or a device that won’t reconnect.</p>
      </div>
      <aside className="recognition" id="achievements" aria-labelledby="recognition-title">
        <p id="recognition-title" className="mono">RECOGNITION <span aria-hidden="true">✳</span></p>
        {achievements.map(achievement => <div key={achievement.competition}>
          <strong>{achievement.competition} {achievement.result.toLowerCase()}</strong>
          <p>{achievement.organizer} · <a href={achievement.projectUrl}>{achievement.project} ↗</a></p>
        </div>)}
      </aside>
    </section>
  </main>;
}

const path = window.location.pathname.replace(/\/+$/, '');
const projectIndex = workbench.findIndex(item => path === `/work/${item.slug}`);
const project = workbench[projectIndex];
if (project) document.title = `${project.title} | Kunal Wagh`;

function App() {
  useEffect(() => {
    const destination = document.getElementById(window.location.hash.slice(1));
    destination?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return <div id="top">
    <Header home={!path} />
    {project ? <main id="content" tabIndex={-1}>
      <CaseStudy
        project={project}
        study={caseStudies[project.slug]}
        previous={workbench[(projectIndex + workbench.length - 1) % workbench.length]}
        next={workbench[(projectIndex + 1) % workbench.length]}
      />
    </main> : path
      ? <main className="shell missing" id="content" tabIndex={-1}><h1>Page not found.</h1><a href="/">Return to the workbench ↗</a></main>
      : <Home />}
    <Footer />
  </div>;
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
