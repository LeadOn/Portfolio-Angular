/** Career milestones, drawn on the terrain of the first screen. */

/** What a step of the career is; it also picks its map symbol. */
export type Kind = 'summit' | 'cert' | 'job' | 'event';

/** Map symbol of each kind, from the sprite in app.html. */
export const SYMBOLS: Record<Kind, string> = {
  summit: '#s-summit',
  cert: '#s-geo',
  job: '#s-base',
  event: '#s-view',
};

export interface Milestone {
  /** Decimal year. */
  t: number;
  /** Displayed date (year-month). */
  ym: string;
  code: string;
  label: string;
  /** Absent on the planned step, whose kind is not known yet. */
  kind?: Kind;
  /** A tagged pin on the ridge; the other milestones are small stakes. */
  pin?: boolean;
  /** Put forward like the hackathon: an amber pin above the ridge. */
  highlight?: boolean;
  /** A talk given at the event. */
  talk?: boolean;
  planned?: boolean;
  /** Ridge altitude at that date: the number of certifications and distinctions reached so far. */
  alt: number | null;
}

/** First and last year of the terrain. */
export const T0 = 2020;
export const T1 = 2032;

/** Certifications and distinctions in order; each one raises the ridge by one step (`alt`). */
const REACHED: Omit<Milestone, 'alt'>[] = [
  {
    t: 2020.62,
    ym: '2020-08',
    code: 'CSA',
    label: $localize`:@@bm.csa:Certified System Administrator`,
    kind: 'cert',
    pin: true,
  },
  {
    t: 2023.17,
    ym: '2023-03',
    code: 'CIS-ITSM',
    label: $localize`:@@bm.itsm:Implementation Specialist ITSM`,
    kind: 'cert',
    pin: true,
  },
  {
    t: 2023.75,
    ym: '2023-10',
    code: 'CAD',
    label: $localize`:@@bm.cad:Certified Application Developer`,
    kind: 'cert',
    pin: true,
  },
  {
    t: 2024.37,
    ym: '2024-05',
    code: 'GENAI+',
    label: $localize`:@@bm.genai:Accréditation Partner Sales GenAI+`,
    kind: 'cert',
  },
  {
    t: 2024.45,
    ym: '2024-06',
    code: 'CIS-CSM',
    label: $localize`:@@bm.csm:Implementation Specialist CSM`,
    kind: 'cert',
    pin: true,
  },
  {
    t: 2025.37,
    ym: '2025-05',
    code: 'RAMPCAMP',
    label: $localize`:@@bm.rampcamp:Accréditation GenAI RampCamp`,
    kind: 'cert',
  },
  {
    t: 2025.45,
    ym: '2025-06',
    code: 'CTA',
    label: $localize`:@@bm.cta:Certified Technical Architect`,
    kind: 'cert',
    pin: true,
  },
  {
    t: 2025.47,
    ym: '2025-06',
    code: 'CIS-DF',
    label: $localize`:@@bm.df:Implementation Specialist CMDB / Data Foundations`,
    kind: 'cert',
    pin: true,
  },
  {
    t: 2026.54,
    ym: '2026-07',
    code: 'HACKATHON',
    label: $localize`:@@bm.hackathon:Lauréat du Hackathon IA ServiceNow, avec Bouygues Telecom`,
    kind: 'summit',
    pin: true,
  },
];

/** Jobs and events: they leave the ridge as it is. Knowledge conferences and talks get a tagged pin. */
const WAYPOINTS: Omit<Milestone, 'alt'>[] = [
  {
    t: 2020.2,
    ym: '2020-03',
    code: 'IN-IT',
    label: $localize`:@@bm.init:Consultant ITSM junior chez IN-IT`,
    kind: 'job',
  },
  {
    t: 2022.7,
    ym: '2022-09',
    code: 'YUNIT',
    label: $localize`:@@bm.yunit:Consultant chez Yunit`,
    kind: 'job',
  },
  {
    t: 2022.87,
    ym: '2022-11',
    code: 'DIIAGE',
    label: $localize`:@@bm.diiage:Diplôme de développeur full-stack, DIIAGE`,
    kind: 'job',
  },
  {
    t: 2023.37,
    ym: '2023-05',
    code: 'K23',
    label: $localize`:@@bm.k23:Knowledge 2023, la conférence annuelle de ServiceNow`,
    kind: 'event',
    pin: true,
  },
  {
    t: 2024.29,
    ym: '2024-04',
    code: 'LAB',
    label: $localize`:@@bm.lab:Innovation Lab Manager chez Yunit`,
    kind: 'job',
  },
  {
    t: 2024.35,
    ym: '2024-05',
    code: 'K24',
    label: $localize`:@@bm.k24:Knowledge 2024, la conférence annuelle de ServiceNow`,
    kind: 'event',
    pin: true,
  },
  {
    t: 2024.87,
    ym: '2024-11',
    code: 'WF24',
    label: $localize`:@@bm.wf24:World Forum Paris 2024, en représentant Yunit`,
    kind: 'event',
  },
  {
    t: 2025.2,
    ym: '2025-03',
    code: 'NS25',
    pin: true,
    talk: true,
    label: $localize`:@@bm.ns25:Now Summit AI Paris 2025 : retour d'expérience sur les agents IA`,
    kind: 'event',
  },
  {
    t: 2025.35,
    ym: '2025-05',
    code: 'K25',
    label: $localize`:@@bm.k25:Knowledge 2025, la conférence annuelle de ServiceNow`,
    kind: 'event',
    pin: true,
  },
  {
    t: 2025.87,
    ym: '2025-11',
    code: 'WF25',
    pin: true,
    talk: true,
    label: $localize`:@@bm.wf25:World Forum Paris 2025 : moderniser ReleaseOps avec l'IA générative`,
    kind: 'event',
  },
  {
    t: 2026.2,
    ym: '2026-03',
    code: 'AIS26',
    pin: true,
    talk: true,
    label: $localize`:@@bm.ais26:AI Summit Paris 2026 : des agents vocaux IA pour un centre de services`,
    kind: 'event',
  },
  {
    t: 2026.35,
    ym: '2026-05',
    code: 'K26',
    label: $localize`:@@bm.k26:Knowledge 2026, la conférence annuelle de ServiceNow`,
    kind: 'event',
    pin: true,
  },
  {
    t: 2026.92,
    ym: '2026-12',
    code: 'WF26',
    pin: true,
    talk: true,
    highlight: true,
    label: $localize`:@@bm.wf26:World Forum Paris 2026 : speaker de la session « From idea to ROI: a Telecom Cockpit built in 6h with Bouygues Telecom »`,
    kind: 'event',
  },
];

export const MILESTONES: Milestone[] = REACHED.map((m, i) => ({ ...m, alt: i + 1 }));
/** The next step, drawn on the unsurveyed part of the terrain. */
export const PLANNED: Milestone = {
  t: 2027.5,
  ym: '2027',
  code: '2027',
  label: $localize`:@@bm.next:Prochaine étape : terrain non relevé`,
  planned: true,
  pin: true,
  alt: null,
};
/** Every milestone in chronological order, the planned step last. */
export const ALL_MILESTONES: Milestone[] = [
  ...MILESTONES,
  ...WAYPOINTS.map((w) => ({ ...w, alt: MILESTONES.filter((m) => m.t <= w.t).length })),
]
  .sort((a, b) => a.t - b.t)
  .concat(PLANNED);

/** Today as a decimal year, clamped to the surveyed range. */
export function nowT(): number {
  const d = new Date();
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  const t = d.getUTCFullYear() + (d.getTime() - start) / (365.25 * 864e5);
  return Math.min(T1 - 1, Math.max(2026.6, t));
}

/** Depth (0 far, 1 near) of the ridge line that carries the pins. */
export const RIDGE_Z = 0.42;
/** Craters on the quiet plains and in front of the ridge: year `t`, depth position `z`, radius `r`, how deep `d`. */
export const CRATERS = [
  { t: 2020.95, z: 0.7, r: 0.45, d: 0.24 },
  { t: 2021.55, z: 0.28, r: 0.4, d: 0.2 },
  { t: 2021.95, z: 0.8, r: 0.55, d: 0.28 },
  { t: 2022.55, z: 0.58, r: 0.36, d: 0.2 },
  { t: 2022.7, z: 0.12, r: 0.38, d: 0.22 },
  { t: 2023.45, z: 0.88, r: 0.38, d: 0.2 },
  { t: 2024.55, z: 0.86, r: 0.42, d: 0.22 },
  { t: 2025.7, z: 0.9, r: 0.35, d: 0.2 },
];
