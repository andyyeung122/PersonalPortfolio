# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: recruiters and hiring managers** screening candidates for full-time software engineering roles. They are time-poor and skim, often arriving from an email or a LinkedIn message, frequently on a phone. They decide within seconds whether Andy's level, stack and impact fit a role.

**Secondary: engineers on interview loops.** They click through to case studies and code for depth. They are served one click in, never at the recruiter's expense.

## Product Purpose

The personal portfolio of **Andy Yeung, Full Stack Software Engineer, New York**. Andy is actively looking for his next full-time role, ideally on a team where he can own features end to end. The site exists to make that hire feel obvious.

Success is a visitor who:

1. understands in seconds who Andy is and what he builds;
2. reads at least one case study of his professional work;
3. continues to his GitHub and/or LinkedIn.

The resume PDF and contact details stay easy to reach, but they are not the primary success actions.

## Positioning

A full-stack engineer who builds enterprise financial-services web applications: accessible TypeScript front ends and RESTful C#/.NET backends on SQL Server. Two things set him apart from a generic full-stack candidate:

- At SS&C, he **led the migration from server-side rendering to a single-page app**.
- He **re-architected an Angular design system into a framework-agnostic component library** that teams across the org adopted.

He uses Claude Code daily and reviews everything it writes before it ships.

The README "About Me" is the canonical positioning. The live site is out of date. It says "Front End Developer", carries an old CCNY-era bio with typos and lists only college projects. Rebuild copy from the README, not from the old site.

## Operating Context

- Recruiters read the site the way they read a resume: a fast scan, then a decision whether to dig in or move on.
- Engineers evaluate it as a work sample. Its own code quality, consistency and accessibility count as evidence, because Andy's specialty is design systems and accessible front ends.
- Visitors arrive mostly from links: a resume, an email signature, LinkedIn, GitHub.

## Capabilities and Constraints

- Current routes: Home, Projects, Resume (embedded PDF via `ng2-pdf-viewer`), plus a Contact dialog. The contact dialog is display-only. A send-email form exists in the code but is commented out because there is no server.
- **Hosting:** static on GitHub Pages, with built output in `docs/` via `angular-cli-ghpages`. There is no backend, so a working contact form would need a third-party service.
- **Stack:** Angular 10 with Angular Material and Flex Layout. Modernizing or replacing the framework is allowed if it serves the work. That's a build decision, not yet made.
- **Content model:**
  - **Professional case studies (lead content).** SS&C work told through problem, approach, decisions, constraints and outcome. **No screenshots or proprietary visuals.** Use diagrams or abstract illustrations Andy owns.
  - **Deployed apps (growing).** Andy will add more in-depth applications deployed live, like Spotter. Each gets a live link, repo, stack and a writeup. The structure must scale as entries are added.
  - **College archive (minor).** Mini-Game, EbayAmazon, Fitness Calander, Snikie and Spotter, as a compact secondary list. Fix spelling in display copy ("Calendar") without breaking repo links.
  - **Resume:** view and download.
  - **Links and contact:** GitHub, LinkedIn, email, phone.

## Brand Commitments

- **Name and title:** Andy Yeung, Full Stack Software Engineer. The existing mark is `src/assets/images/AYCircleLogo.png` (also the favicon).
- **Personality: bold and distinctive.** Confident, opinionated, memorable, so it stands out in a stack of portfolios. Boldness never costs the recruiter's ten-second scan.
- **Anti-references:**
  - **Stock Material / Bootstrap feel.** Nothing like the current deep-purple/amber Angular Material default theme, its default cards and raised buttons.
  - **Corporate fintech blandness.** No navy-and-gray enterprise sameness. The financial-services background is a credential, not an aesthetic to imitate.

## Evidence on Hand

- Positioning and bio: `README.md`.
- Resume PDF: `src/assets/pdf/Andy_Yeung_Resume.pdf`.
- College project screenshots: `src/assets/images/{Mini-Game.png, EbayAmazon.PNG, FitnessCalander.PNG, Snikie.PNG, Spotter.PNG}`.
- Live app: Spotter, `https://spotter-2db82.web.app`.
- Profiles: GitHub `andyyeung122`, LinkedIn `andy-yeung-389440162`.
- Education: B.S. Computer Science, The City College of New York.
- **Absent, and not to be fabricated:** case-study writeups (not yet written), metrics or outcome numbers, testimonials, team sizes, named clients, and any SS&C screenshots. Do not add claims beyond the README and resume without asking.

## Product Principles

1. **Ten-second legibility first.** Who he is, what he builds and where to go next must survive a skim on a phone.
2. **Professional work leads.** Case studies and deployed apps outrank college projects in every placement.
3. **The site is the work sample.** Its craft, consistency and accessibility are part of the pitch.
4. **Prove, don't claim.** Show how problems were solved. Never inflate.
5. **Built to grow.** Adding a case study or deployed app is routine, not a redesign.

## Accessibility & Inclusion

**WCAG 2.2 AA** is a hard requirement. That covers contrast, full keyboard navigation, visible focus, semantic landmarks and headings, real links and buttons (no click handlers on bare `<a>` or `<p>`), meaningful alt text, and `prefers-reduced-motion` support. A portfolio that claims accessible front ends must pass its own audit.
