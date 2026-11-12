// Every fact here comes from the app's own README. Keep it that way.

export interface LiveApp {
  slug: string;
  name: string;
  /** Flap boards carry no arrows, so use words. */
  flapTitle: string;
  summary: string;
  liveUrl: string;
  repoUrl: string;
  /** Shown before visitors open the live app (cold starts, demo data). */
  notice?: string;
  meta: { label: string; value: string }[];
  screenshot: { src: string; width: number; height: number; alt: string; caption: string };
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
];

export function findLiveApp(slug: string | undefined): LiveApp | undefined {
  return LIVE_APPS.find((a) => a.slug === slug);
}
