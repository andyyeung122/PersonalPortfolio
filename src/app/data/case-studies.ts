// Drafted strictly from README.md and the resume PDF. Lines marked TODO(Andy)
// need your own detail before they can say more; nothing here is invented.

export interface RouteLine {
  name: string;
  current: boolean;
  stops: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  /** Flap boards carry no arrows, so use words ("TO"). */
  flapTitle: string;
  summary: string;
  meta: { label: string; value: string }[];
  diagram: { caption: string; lines: RouteLine[] };
  sections: { heading: string; paragraphs: string[] }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'ssr-to-spa',
    title: 'SSR to SPA migration',
    flapTitle: 'SSR to SPA',
    summary:
      'I led my team’s migration from server-side rendering to a single-page application on SS&C’s client-facing fund administration portal.',
    meta: [
      { label: 'Organization', value: 'SS&C Technologies' },
      { label: 'Role', value: 'Full-Stack Software Engineer' },
      { label: 'Years', value: '2024–2026' },
      // TODO(Andy): confirm the portal's front-end framework and add it here.
      { label: 'Stack', value: 'TypeScript · C#/.NET · SQL Server' },
    ],
    diagram: {
      caption: 'How a page view works, before and after the migration.',
      lines: [
        {
          name: 'Before: server-side rendering',
          current: false,
          stops: ['Click a link', 'Server builds the whole page', 'Browser reloads everything'],
        },
        {
          name: 'After: single-page app',
          current: true,
          stops: ['App shell loads once', 'Router swaps the view in the browser', 'REST API returns just the data'],
        },
      ],
    },
    sections: [
      {
        heading: 'The platform',
        paragraphs: [
          'The portal is SS&C’s client-facing fund administration platform. It unifies more than 150 fund applications through Application Request Routing (ARR) and carries fund management workflows, secure document upload and management, and data-driven analytics reporting.',
        ],
      },
      {
        heading: 'The migration',
        paragraphs: [
          'I led the team’s move from server-side rendering, where the server builds every page, to a single-page application that loads once and talks to RESTful APIs as people move through it. Alongside the migration, I led delivery of new user-facing features.',
          // TODO(Andy): add how the migration was sequenced (incremental or all at once), the hardest technical decision, and any outcome you can share.
        ],
      },
      {
        heading: 'The backend underneath',
        paragraphs: [
          'On the API side I refactored legacy code and RESTful endpoints to meet client requirements, writing MSTest unit tests, implementing JWT-based authentication with role-based access control, and applying secure coding practices. I also designed relational schemas in SQL Server that streamlined the client onboarding workflow.',
        ],
      },
      {
        heading: 'How I work',
        paragraphs: [
          'I use Claude Code daily for feature work, refactoring, debugging and documentation. It cut the time I spend writing code and unit tests by roughly 60%, and every line it writes goes through code review before it ships.',
        ],
      },
    ],
  },
  {
    slug: 'component-library',
    title: 'Framework-agnostic component library',
    flapTitle: 'Component library',
    summary:
      'I built an Angular design system for SS&C’s Fund Services application suite, then re-architected it into a framework-agnostic component library so any team could adopt it, whatever their stack.',
    meta: [
      { label: 'Organization', value: 'SS&C Technologies' },
      { label: 'Roles', value: 'Assistant Manager, Software Engineering, then Full-Stack Software Engineer' },
      { label: 'Years', value: '2022–2026' },
      // TODO(Andy): confirm the library's tooling (for example Storybook) and add it here.
      { label: 'Stack', value: 'Angular · TypeScript · CSS/SCSS' },
    ],
    diagram: {
      caption: 'From one framework’s design system to components any stack can use.',
      lines: [
        {
          name: '2022–24: Angular design system',
          current: false,
          stops: ['Reusable Angular components', 'One UI across Fund Services', 'Angular teams only'],
        },
        {
          name: '2024–26: framework-agnostic library',
          current: true,
          stops: ['Same components, no framework lock-in', 'Reusable across tech stacks', 'Cross-team adoption'],
        },
      ],
    },
    sections: [
      {
        heading: 'One look across the suite',
        paragraphs: [
          'As Assistant Manager, Software Engineering, I spearheaded the design and development of an Angular-based design system and reusable component library. It established a consistent UI and UX across the Fund Services application suite.',
        ],
      },
      {
        heading: 'Getting teams to adopt it',
        paragraphs: [
          'Adoption was as much the job as the code. I worked with multiple engineering teams to integrate the design system, gave technical guidance, and embedded as a loaned developer on partner teams to deliver features and unblock critical deadlines.',
        ],
      },
      {
        heading: 'Making it framework-agnostic',
        paragraphs: [
          'An Angular-only library stops at Angular teams. I re-architected the design system into a framework-agnostic component library, so the same reusable components work for any team regardless of tech stack.',
          // TODO(Andy): add the approach (for example Web Components), how accessibility (WCAG) is handled in the components, and how many teams or apps adopted it, if you can share.
        ],
      },
    ],
  },
];

export function findCaseStudy(slug: string | undefined): CaseStudy | undefined {
  return CASE_STUDIES.find((s) => s.slug === slug);
}
