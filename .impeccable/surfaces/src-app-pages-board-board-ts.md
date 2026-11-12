---
version: 1
slug: "src-app-pages-board-board-ts"
primary_target: "src/app/pages/board/board.ts"
related_targets: ["src/app/pages/case-study/case-study.ts","src/app/pages/resume/resume.ts","src/app/app.ts"]
---

# Portfolio site — surface brief

Scope: whole site as one system. Home board (Experience), case studies ×2 (Read), resume and contact (Operate), not-found.
Audience/job: recruiters skim on phones in seconds; engineers read one level down. Primary action: open a case study, then GitHub or LinkedIn.
Proof: SS&C case studies drafted strictly from README and resume facts (unconfirmed lines carry TODO(Andy) in the data file), Spotter live, college archive.
Constraints: WCAG 2.2 AA, current Angular, static on GitHub Pages under /PersonalPortfolio/ from docs/, self-hosted fonts.
Unresolved: case-study depth beyond resume facts (Andy to write); Spotter repo link unknown.

## Direction contract

THESIS: Andy's work is a departures board. Every project is a ranked row with a status, scannable in one gaze. It refuses the hero-plus-card-grid developer portfolio.

OWN-WORLD: Matte flap black panels inside a brushed-steel frame, separated by steel rails. White painted condensed capitals sit in split cells. Amber row lamps and amber status text mark live and focused things. Dim gray marks departed rows. There are no cards, gradients-as-decoration or glow.

STORY: In seconds the visitor sees a full-stack engineer from New York who is open to roles, with two SS&C case studies boarding and one live app. They open a case study, then leave for GitHub or LinkedIn.

FIRST VIEWPORT: A nav strip carries amber-outlined GitHub/LinkedIn. Below it, the ANDY YEUNG flap tiles span about 60% of the width, with title, city and an amber OPEN TO FULL-TIME ROLES lamp line on the right. The departures table follows (destination / via / type / status). Case-study rows sit first and the archive rows dim.

FORM: Split-flap concourse board (dealt challenger signals-instruments-split-flap-concourse, chosen by the user, which matched grounded candidate #4). seed:69e6953f58548318. Signature interaction: one flap cascade resolves the name and rows on first load. Each route change re-flips the page title. Focus lights the row lamp and frames the row. Reduced-motion lands text instantly.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
