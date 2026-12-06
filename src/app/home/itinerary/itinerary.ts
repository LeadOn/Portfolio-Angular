import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Section } from '../../shared/ui/section';
import { SectionIntro } from '../../shared/ui/section-intro';
import { Kind, SYMBOLS } from '../../shared/data/career';

type Filter = Kind | 'all';
interface Waypoint {
  kind: Kind;
  /** Year and month, also the machine-readable datetime. */
  ym: string;
  title: string;
  org?: string;
  desc?: string;
  /** An event put forward like a distinction. */
  highlight?: boolean;
}

/** Organisation line of every ServiceNow event. */
const EVENT = $localize`:@@xp.event:Événement ServiceNow`;
/** Shared description of the two consulting roles. */
const PORTALS = $localize`:@@xp.senior.d:Applications métier et Service Portals sur ServiceNow, accompagnement de clients qui partent de zéro.`;

@Component({
  selector: 'app-itinerary',
  templateUrl: './itinerary.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Section, SectionIntro],
})
export class Itinerary {
  protected readonly symbols = SYMBOLS;

  private readonly waypoints: Waypoint[] = [
    {
      kind: 'event',
      ym: '2026-12',
      title: $localize`:@@xp.wf26.t:Speaker au World Forum Paris 2026`,
      org: EVENT,
      desc: $localize`:@@xp.wf26.d:Session « From idea to ROI: a Telecom Cockpit built in 6h with Bouygues Telecom ».`,
      highlight: true,
    },
    {
      kind: 'summit',
      ym: '2026-07',
      title: $localize`:@@xp.hackathon.t:Lauréat du Hackathon IA ServiceNow 2026`,
      org: 'Bouygues Telecom',
      desc: $localize`:@@xp.hackathon.d:Une solution construite avec Build Agent de ServiceNow et l'optimisation de processus par l'IA, aux côtés de deux coéquipiers de Bouygues Telecom.`,
    },
    { kind: 'event', ym: '2026-05', title: 'Knowledge 2026', org: EVENT },
    {
      kind: 'event',
      ym: '2026-03',
      title: 'AI Summit Paris',
      desc: $localize`:@@xp.ais26.d:Retour d'expérience : des agents vocaux IA pour optimiser un centre de services.`,
    },
    {
      kind: 'event',
      ym: '2025-11',
      title: 'World Forum Paris',
      desc: $localize`:@@xp.wf25.d:Retour d'expérience : moderniser ReleaseOps avec l'IA générative.`,
    },
    {
      kind: 'cert',
      ym: '2025-06',
      title: 'Certified Technical Architect',
      org: 'ServiceNow',
      desc: $localize`:@@xp.cta.d:Valide cinq années d'expérience sur la plateforme.`,
    },
    {
      kind: 'cert',
      ym: '2025-06',
      title: 'CIS CMDB & Data Foundations',
      org: 'ServiceNow',
      desc: $localize`:@@xp.df.d:Nouveau prérequis du programme de certification 2026.`,
    },
    {
      kind: 'cert',
      ym: '2025-05',
      title: $localize`:@@xp.rampcamp.t:Accréditation GenAI RampCamp`,
      org: $localize`:@@certs.k2025:Knowledge 2025, Las Vegas`,
    },
    { kind: 'event', ym: '2025-05', title: 'Knowledge 2025', org: EVENT },
    {
      kind: 'event',
      ym: '2025-03',
      title: 'Now Summit AI Paris',
      desc: $localize`:@@xp.ns25.d:Retour d'expérience sur les agents IA, le jour de leur mise en service chez les clients.`,
    },
    {
      kind: 'event',
      ym: '2024-11',
      title: 'World Forum Paris',
      desc: $localize`:@@xp.wf24.d:Les nouveautés de la plateforme, en représentant Yunit.`,
    },
    {
      kind: 'cert',
      ym: '2024-06',
      title: 'CIS Customer Service Management',
      org: 'ServiceNow',
      desc: $localize`:@@xp.csm.d:Dernière étape pour devenir éligible au CTA.`,
    },
    {
      kind: 'cert',
      ym: '2024-05',
      title: $localize`:@@xp.genai.t:Accréditation Partner Sales GenAI+`,
      org: $localize`:@@certs.k2024:Knowledge 2024, Las Vegas`,
    },
    { kind: 'event', ym: '2024-05', title: 'Knowledge 2024', org: EVENT },
    {
      kind: 'job',
      ym: '2024-04',
      title: 'Innovation Lab Manager',
      org: 'Yunit',
      desc: $localize`:@@xp.lab.d:Je dirige le laboratoire d'innovation : de nouvelles applications autour des technologies émergentes, à commencer par l'IA générative.`,
    },
    { kind: 'job', ym: '2024-01', title: 'Senior Consultant', org: 'Yunit', desc: PORTALS },
    { kind: 'cert', ym: '2023-10', title: 'Certified Application Developer', org: 'ServiceNow' },
    { kind: 'event', ym: '2023-05', title: 'Knowledge 2023', org: EVENT },
    {
      kind: 'cert',
      ym: '2023-03',
      title: 'CIS IT Service Management',
      org: 'ServiceNow',
      desc: $localize`:@@xp.itsm.d:Obtenue en travaillant sur de nombreux pans de la plateforme : SecOps, ITSM, Agile, Performance Analytics.`,
    },
    {
      kind: 'job',
      ym: '2022-11',
      title: $localize`:@@xp.diiage.t:Diplôme de développeur full-stack`,
      org: 'DIIAGE',
    },
    {
      kind: 'job',
      ym: '2022-09',
      title: 'Consultant',
      org: $localize`:@@xp.yunit1.org:Yunit · jusqu'en janvier 2024`,
      desc: PORTALS,
    },
    {
      kind: 'job',
      ym: '2020-09',
      title: $localize`:@@xp.bde.t:Vice-président du bureau des étudiants`,
      org: $localize`:@@xp.bde.org:DIIAGE · 2020 à 2022`,
      desc: $localize`:@@xp.bde.d:Des activités pour les étudiants, et un coup de main à l'école sur ses projets.`,
    },
    {
      kind: 'job',
      ym: '2020-09',
      title: 'Microsoft Student Ambassador',
      org: $localize`:@@xp.msa.org:DIIAGE · 2020 à 2021`,
    },
    {
      kind: 'cert',
      ym: '2020-08',
      title: 'Certified System Administrator',
      org: 'ServiceNow',
      desc: $localize`:@@xp.csa.d:Obtenue pendant mon stage chez IN-IT ; tous les deltas validés depuis.`,
    },
    {
      kind: 'job',
      ym: '2020-03',
      title: $localize`:@@xp.init.t:Consultant ITSM junior`,
      org: $localize`:@@xp.init.org:IN-IT · jusqu'en août 2022`,
      desc: $localize`:@@xp.init.d:Applications métier et Service Portals sur ServiceNow, producteurs personnalisés pour Apache Kafka.`,
    },
  ];

  protected readonly filters = (
    [
      { kind: 'all', label: $localize`:@@xp.f.all:Tout` },
      { kind: 'job', label: $localize`:@@xp.f.job:Postes et formation` },
      { kind: 'cert', label: $localize`:@@xp.f.cert:Certifications et accréditations` },
      { kind: 'event', label: $localize`:@@xp.f.event:Événements` },
      { kind: 'summit', label: $localize`:@@xp.f.summit:Distinctions` },
    ] satisfies { kind: Filter; label: string }[]
  ).map((f) => ({ ...f, count: this.of(f.kind).length }));

  protected readonly filter = signal<Filter>('all');
  protected readonly shown = computed(() => this.of(this.filter()));

  protected readonly stats = [
    { value: '6+', label: $localize`:@@xp.s.years:années sur ServiceNow` },
    { value: '6', label: $localize`:@@xp.s.certs:certifications` },
    { value: `${this.of('event').length}`, label: $localize`:@@xp.s.events:événements ServiceNow` },
    { value: '2', label: $localize`:@@xp.s.companies:entreprises` },
  ];

  /** Waypoints of one kind, or all of them. */
  private of(kind: Filter): Waypoint[] {
    return kind === 'all' ? this.waypoints : this.waypoints.filter((w) => w.kind === kind);
  }
}
