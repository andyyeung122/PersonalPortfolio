export type RowStatus = 'boarding' | 'on-time' | 'departed';

export interface BoardRow {
  /** Board text. Flap boards carry no arrows, so use words ("TO"). */
  destination: string;
  /** Full name for screen readers and link text. */
  name: string;
  via: string;
  type: 'Case study' | 'Live app' | 'Project' | 'Archive';
  status: RowStatus;
  /** Internal route (case studies) or external URL. */
  href: string;
  external: boolean;
}

export interface BoardGroup {
  label: string;
  rows: BoardRow[];
}

export const STATUS_LABEL: Record<RowStatus, string> = {
  boarding: 'Boarding',
  'on-time': 'On time',
  departed: 'Departed',
};

// To add a deployed app, add a row to "Live apps"; a local-only one goes under "Projects". The board grows on its own.
export const BOARD: BoardGroup[] = [
  {
    label: 'Case studies',
    rows: [
      {
        destination: 'SSR to SPA migration',
        name: 'SSR to SPA migration case study',
        via: 'SS&C · 2024–26',
        type: 'Case study',
        status: 'boarding',
        href: '/work/ssr-to-spa',
        external: false,
      },
      {
        destination: 'Component library',
        name: 'Framework-agnostic component library case study',
        via: 'SS&C · 2022–26',
        type: 'Case study',
        status: 'boarding',
        href: '/work/component-library',
        external: false,
      },
    ],
  },
  {
    label: 'Live apps',
    rows: [
      {
        destination: 'Mini TallyIQ',
        name: 'Mini TallyIQ, live finance app',
        via: 'React · FastAPI',
        type: 'Live app',
        status: 'on-time',
        href: '/apps/mini-tallyiq',
        external: false,
      },
      {
        destination: 'Spotter',
        name: 'Spotter, live app',
        via: 'Angular · Firebase',
        type: 'Live app',
        status: 'on-time',
        href: 'https://spotter-2db82.web.app',
        external: true,
      },
    ],
  },
  {
    label: 'Projects',
    rows: [
      {
        destination: 'PoE Advisor',
        name: 'PoE Advisor, AI chat agent',
        via: 'Python · Claude',
        type: 'Project',
        status: 'on-time',
        href: '/apps/poe-advisor',
        external: false,
      },
    ],
  },
  {
    label: 'Archive',
    rows: [
      {
        destination: 'Snikie',
        name: 'Snikie on GitHub',
        via: 'Angular · Firebase',
        type: 'Archive',
        status: 'departed',
        href: 'https://github.com/snikie/Snikie',
        external: true,
      },
      {
        destination: 'Fitness Calendar',
        name: 'Fitness Calendar on GitHub',
        via: 'Angular · MySQL',
        type: 'Archive',
        status: 'departed',
        href: 'https://github.com/varunchennamadhava/FitnessCalander',
        external: true,
      },
      {
        destination: 'EbayAmazon',
        name: 'EbayAmazon on GitHub',
        via: 'Java',
        type: 'Archive',
        status: 'departed',
        href: 'https://github.com/andyyeung122/EbayAmazon',
        external: true,
      },
      {
        destination: 'Mini-Game',
        name: 'Mini-Game on GitHub',
        via: 'Java',
        type: 'Archive',
        status: 'departed',
        href: 'https://github.com/SheinH/Survival-Game',
        external: true,
      },
    ],
  },
];
