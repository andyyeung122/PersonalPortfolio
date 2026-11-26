// Every fact here comes from the app's own README. Keep it that way.

export interface LiveApp {
  slug: string;
  name: string;
  /** Flap boards carry no arrows, so use words. */
  flapTitle: string;
  summary: string;
  /** Omit for projects that only run locally. */
  liveUrl?: string;
  repoUrl: string;
  /** Shown before visitors open the live app (cold starts, demo data). */
  notice?: string;
  meta: { label: string; value: string }[];
  screenshot?: { src: string; width: number; height: number; alt: string; caption: string };
  highlights: { heading: string; points: string[] }[];
}

export const LIVE_APPS: LiveApp[] = [
  {
    slug: 'mini-tallyiq',
    name: 'Mini TallyIQ',
    flapTitle: 'Mini TallyIQ',
    summary:
      'A practice internal finance app: customers, campaigns, invoices with an approval workflow, credit memos, an append-only audit trail, delivery reconciliation, a NetSuite sync with retries, payments, AR aging, a dashboard, anomaly flags and invoice PDFs.',
    liveUrl: 'https://mini-tallyiq.onrender.com',
    repoUrl: 'https://github.com/andyyeung122/mini-TallyIQ',
    notice:
      'Runs on Render’s free plan, so it sleeps when idle and the first visit can take about a minute to wake. Demo data is fictional and resets on restart. Pick who you’re acting as (Priya, Marcus or Dana) in the top right to try the approval workflow.',
    meta: [
      { label: 'Front end', value: 'React · TypeScript · Recharts' },
      { label: 'Back end', value: 'FastAPI · SQLAlchemy · SQLite' },
      { label: 'Hosting', value: 'Docker on Render' },
      { label: 'Tests', value: 'pytest' },
    ],
    screenshot: {
      src: 'assets/images/MiniTallyIQ.png',
      width: 931,
      height: 791,
      alt: 'Mini TallyIQ dashboard: open receivables, past due, days sales outstanding and 30-day collections, a needs-attention notice, a billed versus collected chart by month, and open receivables by age.',
      caption: 'The dashboard, acting as Priya (AR specialist), with six months of demo data.',
    },
    highlights: [
      {
        heading: 'Approvals with segregation of duties',
        points: [
          'Invoices move draft → pending approval → approved → posted. Skipping a step is rejected, and sending one back requires a reason.',
          'Nobody approves an invoice they prepared or submitted, or a credit memo they created, even with both roles.',
          'The server sends each invoice’s allowed actions for the current user, the UI renders only those buttons, and the API re-checks every request.',
          'Transitions are conditional updates, so if two approvers click at once, one wins and the other gets a 409.',
        ],
      },
      {
        heading: 'Posted means immutable',
        points: [
          'Corrections go through credit memos, which can’t exceed what’s left on the invoice.',
          'Every change writes before and after snapshots, actor and reason to an append-only audit log, in the same transaction as the change.',
          'A SQLAlchemy before_flush hook refuses to edit audit events or posted invoices, or delete financial records, even from code that bypasses the API.',
        ],
      },
      {
        heading: 'Reconciliation and NetSuite sync',
        points: [
          'Delivery CSV imports are all-or-nothing with line-numbered errors, refuse duplicate files by checksum, and handle restated days.',
          'Variances over a threshold are flagged and valued in dollars, and new data reopens a resolved flag.',
          'Posting and queueing the sync share one transaction (a transactional outbox). Idempotency keys, backoff retries and worker leases keep the mock NetSuite from ever getting a duplicate.',
        ],
      },
      {
        heading: 'Dashboard, aging and anomaly flags',
        points: [
          'Point-in-time AR aging and DSO: move the as-of date and everything recomputes as it stood that day.',
          'Anomaly flags use a median-based modified z-score so one huge past invoice can’t skew them. Approving a flagged invoice requires a note.',
          'Invoice PDFs render on the server, with a DRAFT watermark on anything not posted. Charts use a color-blind-checked palette and offer table views.',
        ],
      },
    ],
  },
  {
    slug: 'poe-advisor',
    name: 'PoE Advisor',
    flapTitle: 'PoE Advisor',
    summary:
      'A chat agent for Path of Exile 1. Point it at your character and ask for your next cost-effective upgrade for survivability and damage, or for the money-making strategies that pay right now. It answers from live price, trade and character data.',
    repoUrl: 'https://github.com/andyyeung122/poe-advisor',
    notice:
      'Not hosted: it runs on your own machine, as a terminal chat on the Anthropic API or as an MCP server inside Claude Code. Setup steps are in the README.',
    meta: [
      { label: 'Language', value: 'Python' },
      { label: 'Model', value: 'Claude · tool use' },
      { label: 'Interfaces', value: 'CLI chat · MCP server' },
      { label: 'Retrieval', value: 'BM25 over Reddit' },
      { label: 'Tests', value: 'pytest, offline' },
    ],
    highlights: [
      {
        heading: 'Live data, one build shape',
        points: [
          'Prices come from poe.ninja and rare-item searches from the official trade API. Builds load from poe.ninja, the pathofexile.com character API or a Path of Building code, normalized into one snapshot.',
          'The trade client tracks the X-Rate-Limit headers the site sends, so it stays inside its limits.',
        ],
      },
      {
        heading: 'Gaps first, then purchases',
        points: [
          'A deterministic pass flags objective weaknesses: uncapped resistances, a low life pool or max hit for the level, missing flask immunities, under-levelled gems, small links, a missing anoint.',
          'Claude turns each gap into a priced purchase, keeping the current item’s life and resistances as minimums so a swap doesn’t open a new hole.',
          'Options are ranked by improvement per divine, with a top 3 for survivability and for damage, each with a trade link or craft steps.',
          'DPS-gain figures are estimates. Only Path of Building computes exact before and after numbers, so a candidate goes there before a big purchase.',
        ],
      },
      {
        heading: 'Retrieval that ages out',
        points: [
          'Reddit strategy posts and top comments go into a local BM25 index, which suits queries that hinge on exact jargon like “T17” or “Mageblood”.',
          'Scores blend with a 90-day half-life on post age, since a farming strategy from three leagues ago can be wrong now.',
          'Claude’s web search fills in fresh guides and patch notes when the index is thin, and can be turned off.',
        ],
      },
      {
        heading: 'Two ways in, one set of rules',
        points: [
          'The same tools run as a terminal chat on the Anthropic API or through an MCP server in Claude Code, both following one advisor prompt.',
          'Prompt caching keeps the API chat cheap: an upgrade question that loads a build and runs a few lookups usually costs a few cents to a few tens of cents.',
          'Tests run offline: PoB parsing, the gap rules, rate-limit math, retrieval ranking, the trade query shape, the agent’s tool loop with a fake Claude client, and the MCP server protocol.',
        ],
      },
    ],
  },
];

export function findLiveApp(slug: string | undefined): LiveApp | undefined {
  return LIVE_APPS.find((a) => a.slug === slug);
}
