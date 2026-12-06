import type { CaseStudy as Study } from './content/caseStudies';
import type { Project } from './content/projects';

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
      <nav className="case-breadcrumb mono flex flex-wrap items-center justify-between gap-3" aria-label="Breadcrumb">
        <a href={`/#${project.slug}`}><span aria-hidden="true">←</span> Selected work</a>
        <span>WORKBENCH / CASE STUDY</span>
      </nav>

      <header className="case-intro grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,.38fr)]">
        <div>
          <p className="mono section-label">BUILD NOTES</p>
          <h1 id="case-title">{project.title}<span aria-hidden="true">.</span></h1>
          <p className="case-summary">{project.summary}</p>
          <p className="case-description">{project.description}</p>
        </div>
        <aside className="case-annotation" aria-label="Project details">
          <p className="mono section-label">ON THE BENCH</p>
          <p>{project.implementationNote}</p>
          <ul className="case-tech flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
          </ul>
          <div className="project-links flex flex-wrap gap-x-4">
            {project.repositoryUrl && <a href={project.repositoryUrl}>Repository ↗</a>}
            {project.demoUrl && <a href={project.demoUrl}>Live demo ↗</a>}
            {project.devpostUrl && <a href={project.devpostUrl}>Devpost ↗</a>}
          </div>
        </aside>
      </header>

      <figure className="case-flow">
        <figcaption className="mono">FIG. 01 / DOCUMENTED SIGNAL PATH</figcaption>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
          {study.flow.map((step, index) => (
            <li key={step.label}>
              <p className="mono"><span>{String(index + 1).padStart(2, '0')}</span> {step.label}</p>
              <strong>{step.value}</strong>
            </li>
          ))}
        </ol>
      </figure>

      <div className="case-reading grid gap-8 lg:grid-cols-[minmax(11rem,.3fr)_minmax(0,1fr)]">
        <nav className="case-outline self-start lg:sticky lg:top-6" aria-label="On this page">
          <p className="mono section-label">ON THIS PAGE</p>
          <a href="#case-challenge-title">The challenge</a>
          {study.sections.map(section => <a key={section.label} href={`#${sectionId(section.label)}`}>{section.label}</a>)}
          <a href="#case-results-title">Outcomes</a>
          <a href="#case-validation-title">Evidence log</a>
        </nav>
        <div>
          <section className="case-chapter" aria-labelledby="case-challenge-title">
            <p className="mono section-label">THE CHALLENGE</p>
            <h2 id="case-challenge-title">{study.challenge.title}</h2>
            {study.challenge.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </section>
          {study.sections.map(section => (
            <section className="case-chapter" key={section.label} aria-labelledby={sectionId(section.label)}>
              <p className="mono section-label">{section.label}</p>
              <h2 id={sectionId(section.label)}>{section.title}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
            </section>
          ))}
          <section className="case-chapter" aria-labelledby="case-results-title">
            <h2 id="case-results-title">What the build demonstrates.</h2>
            <dl className="case-outcomes grid gap-1 sm:grid-cols-3">
              {study.outcomes.map(outcome => (
                <div key={outcome.label}>
                  <dt>{outcome.label}</dt>
                  <dd>{outcome.value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="case-chapter" aria-labelledby="case-validation-title">
            <p className="mono section-label">EVIDENCE LOG</p>
            <h2 id="case-validation-title">What I could verify.</h2>
            <ol className="case-evidence">
              {study.validation.map(item => <li key={item}>{item}</li>)}
            </ol>
          </section>
        </div>
      </div>

      <nav className="case-pagination flex flex-wrap justify-between gap-3" aria-label="Other case studies">
        <a href={`/work/${previous.slug}/`}><span className="mono">← PREVIOUS</span>{previous.title}</a>
        <a href={`/work/${next.slug}/`}><span className="mono">NEXT →</span>{next.title}</a>
      </nav>
    </article>
  );
}
