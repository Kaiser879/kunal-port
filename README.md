# Kunal Wagh — portfolio

A project-focused portfolio built with Astro, TypeScript, and GSAP. Case studies
cover MeM, AirBlued, and Your Next Binge, with implementation notes alongside
each project's summary.

## Run locally

Use **Node.js 22.23.4 or later** and **npm 9.6.5 or later**, as required by the
locked Astro version.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run check` | Run Astro's project checks |
| `npm run build` | Generate the production site |
| `npm run preview` | Preview the production build locally |

## Editing the portfolio

- [Project summaries](src/content/projects.ts) contain titles, descriptions,
  technology lists, and project links.
- [Case studies](src/content/caseStudies.ts) contain the longer project narratives.
- [Achievements](src/content/achievements.ts) hold achievement content.
- [src/pages](src/pages/) defines pages; [src/components](src/components/)
  contains reusable interface elements.
- [public](public/) contains static assets.

Project preview illustrations are authored representations, not application
screenshots. Update the summary and case study together when a project changes.
