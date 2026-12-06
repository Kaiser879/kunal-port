import type { CaseStudy as Study } from './content/caseStudies';
import type { Project } from './content/projects';
import './case-study.css';

type Props = {
  project: Project;
  study: Study;
  previous: Project;
  next: Project;
};

const sectionId = (label: string) =>
  `section-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

export default function CaseStudy({ project, study, previous, next }: Props) {
  return (
    <article className="case-page shell" aria-labelledby="case-title">
      <nav className="case-breadcrumb" aria-label="Breadcrumb">
        <a href={`/#${project.slug}`}><span aria-hidden="true">←</span> Selected work</a>
        <span className="case-breadcrumb-meta">WORKBENCH / CASE STUDY</span>
      </nav>

      <header className="case-hero">
        <div className="case-hero-copy">
          <p className="case-eyebrow">BUILD NOTES</p>
          <h1 id="case-title">{project.title}<span aria-hidden="true">.</span></h1>
          <p className="case-summary">{project.summary}</p>
          <p className="case-description">{project.description}</p>
        </div>
        <aside className="case-brief" aria-label="Project details">
          <p className="case-label">ON THE BENCH</p>
          <p className="case-brief-note">{project.implementationNote}</p>
          <ul className="case-tech" aria-label="Technologies">
            {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="case-links">
            {project.repositoryUrl && <a className="case-link case-link-primary" href={project.repositoryUrl}>Repository <span aria-hidden="true">↗</span></a>}
            {project.demoUrl && <a className="case-link" href={project.demoUrl}>Live demo <span aria-hidden="true">↗</span></a>}
            {project.devpostUrl && <a className="case-link" href={project.devpostUrl}>Devpost <span aria-hidden="true">↗</span></a>}
          </div>
        </aside>
      </header>

      <figure className="case-flow">
        <figcaption className="case-flow-head">
          <span className="case-flow-fig">FIG. 01</span>
          <span className="case-flow-title">DOCUMENTED SIGNAL PATH</span>
        </figcaption>
        <ol className="case-flow-track">
          {study.flow.map((step, index) => (
            <li key={step.label}>
              <span className="case-flow-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <span className="case-flow-label">{step.label}</span>
              <strong className="case-flow-value">{step.value}</strong>
            </li>
          ))}
        </ol>
      </figure>

      <div className="case-reading">
        <nav className="case-outline" aria-label="On this page">
          <p className="case-label">ON THIS PAGE</p>
          <a href="#case-challenge-title">The challenge</a>
          {study.sections.map(section => <a key={section.label} href={`#${sectionId(section.label)}`}>{section.label}</a>)}
          <a href="#case-results-title">Outcomes</a>
          <a href="#case-validation-title">Evidence log</a>
        </nav>
        <div className="case-body">
          <section className="case-chapter case-challenge" aria-labelledby="case-challenge-title">
            <p className="case-label">THE CHALLENGE</p>
            <h2 id="case-challenge-title">{study.challenge.title}</h2>
            {study.challenge.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
          {study.sections.map(section => (
            <section className="case-chapter" key={section.label} aria-labelledby={sectionId(section.label)}>
              <p className="case-label">{section.label}</p>
              <h2 id={sectionId(section.label)}>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
            </section>
          ))}
          <section className="case-chapter case-outcomes-section" aria-labelledby="case-results-title">
            <h2 id="case-results-title">What the build demonstrates.</h2>
            <dl className="case-outcomes">
              {study.outcomes.map(outcome => (
                <div key={outcome.label}>
                  <dt>{outcome.label}</dt>
                  <dd>{outcome.value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="case-chapter case-evidence-section" aria-labelledby="case-validation-title">
            <p className="case-label">EVIDENCE LOG</p>
            <h2 id="case-validation-title">What I could verify.</h2>
            <ol className="case-evidence">
              {study.validation.map(item => <li key={item}>{item}</li>)}
            </ol>
          </section>
        </div>
      </div>

      <nav className="case-pagination" aria-label="Other case studies">
        <a className="case-page-link case-page-link-prev" href={`/work/${previous.slug}/`}>
          <span className="case-label"><span aria-hidden="true">←</span> PREVIOUS</span>
          <strong>{previous.title}</strong>
        </a>
        <a className="case-page-link case-page-link-next" href={`/work/${next.slug}/`}>
          <span className="case-label">NEXT <span aria-hidden="true">→</span></span>
          <strong>{next.title}</strong>
        </a>
      </nav>
    </article>
  );
}
