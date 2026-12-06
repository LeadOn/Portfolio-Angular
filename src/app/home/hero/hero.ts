import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { Cartouche } from '../../shared/ui/cartouche';
import {
  ALL_MILESTONES,
  CRATERS,
  MILESTONES,
  Milestone,
  RIDGE_Z,
  T0,
  T1,
  nowT,
} from '../../shared/data/career';

/** relief.js is loaded as a global script (angular.json > scripts) and shared with the brand book. */
declare const Relief: {
  isoTerrain(
    canvas: HTMLCanvasElement,
    opts: object,
  ): {
    project(t: number, z: number, h: number): [number, number];
    height(t: number, z: number): number;
  };
};
type Geometry = ReturnType<typeof Relief.isoTerrain>;

/**
 * Stem lengths a tag can take, one tag height apart: the lowest one clear of the other tags, of
 * the hero's text and of the terrain's edge wins. Certifications stand above the ridge, events
 * hang below it. Longer pins are stacked lower, so a stem that runs past a neighbour's tag goes
 * behind it.
 */
const LADDER = [30, 58, 86, 114, 142];
/**
 * On each rung a tag is tried centred on its stem, then as a flag on either side of it, the stem
 * this far from the tag's edge. A tag that fits nowhere shrinks to a dot; these ones always keep it.
 * The others are laid out certifications first, then the conferences, then the talks.
 */
const FLAG_INSET = 8;
const FIRST = ['HACKATHON', 'WF26', 'CTA', '2027', 'CSA'];
const DOT_STEM = 20;
/** Stake heights; a stake takes the first one, in turn, whose cap stays clear of the tags. */
const STAKE_STEMS = [14, 26, 38];
/** Height of a pin's foot, and the gap kept between a tag and anything else. */
const FOOT_H = 7;
const GAP = 4;
/** Where a tag goes: its stem length, its offset from the stem, and its side of the ridge. */
interface Place {
  stem: number;
  shift: number;
  hang: boolean;
}
interface Box {
  l: number;
  r: number;
  t: number;
  b: number;
}
const apart = (a: Box, b: Box) =>
  a.r + GAP <= b.l || b.r + GAP <= a.l || a.b + GAP <= b.t || b.b + GAP <= a.t;
/** Whether the vertical segment x, from top to bottom, runs through a box. */
const crosses = (x: number, top: number, bottom: number, box: Box) =>
  x > box.l - GAP && x < box.r + GAP && top < box.b && bottom > box.t;
const PALETTE = {
  ground: '#14171D',
  shade: '#3A424D',
  night: '#050608',
  skirt: '#07080A',
  dim: '#4A525C',
  faint: '#7C8590',
  label: '#9AA1A9',
};

/**
 * A pin is a tag, a stem and a foot. The tag lights up on hover, focus and selection. Only the tag
 * and the foot catch the pointer, so that a long pin never covers the stakes behind it.
 */
const TAG = [
  'pointer-events-auto border bg-void-950 px-[0.45rem] py-[0.2rem] font-mono text-[0.72rem] whitespace-nowrap',
  'transition-[background-color,color] duration-200 ease-snap',
  'group-hover:text-void-900 group-focus-visible:text-void-900 group-aria-pressed:text-void-900',
  'group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-regolith-100',
  'group-data-dot:hidden',
].join(' ');
/** A flagged tag moves its button by --shift; the stem and the foot move back onto the milestone. */
const STEM = 'h-(--stem,48px) w-px -translate-x-(--shift) drop-shadow-glow';
/** Below the ridge (data-hang, set by the layout) the pin is drawn upside down. */
const HANG = {
  tag: 'group-data-hang:order-1',
  foot: 'group-data-hang:-order-1 group-data-hang:translate-y-0',
};
const FOOT =
  'pointer-events-auto size-[7px] translate-y-[3px] -translate-x-(--shift) rotate-45 drop-shadow-glow';
const lit = (color: 'neon' | 'neon-2') =>
  color === 'neon'
    ? 'group-hover:bg-neon group-focus-visible:bg-neon group-aria-pressed:bg-neon'
    : 'group-hover:bg-neon-2 group-focus-visible:bg-neon-2 group-aria-pressed:bg-neon-2';
/**
 * The other milestones are survey stakes: a cap on a short stem, planted on the ridge.
 * Their tag only shows on hover, focus and selection.
 */
const STAKE_TAG = [
  TAG,
  'absolute bottom-full left-1/2 mb-1.5 hidden -translate-x-1/2',
  'group-hover:block group-focus-visible:block group-aria-pressed:block',
].join(' ');
const CAP =
  'size-1.5 transition-transform duration-200 ease-snap group-hover:scale-150 group-aria-pressed:scale-150';
const STAKE_STEM = 'h-(--stem,14px) w-px';
const NEUTRAL =
  'group-hover:bg-regolith-100 group-focus-visible:bg-regolith-100 group-aria-pressed:bg-regolith-100';
const STAKES = {
  cert: {
    tag: `${STAKE_TAG} border-neon text-regolith-100 ${lit('neon')}`,
    cap: `${CAP} bg-neon`,
    stem: `${STAKE_STEM} bg-[color-mix(in_srgb,var(--neon)_60%,transparent)]`,
  },
  job: {
    tag: `${STAKE_TAG} border-regolith-200 text-regolith-100 ${NEUTRAL}`,
    cap: `${CAP} bg-regolith-100`,
    stem: `${STAKE_STEM} bg-regolith-300`,
  },
  event: {
    tag: `${STAKE_TAG} border-regolith-200 text-regolith-100 ${NEUTRAL}`,
    cap: `${CAP} border border-regolith-100`,
    stem: `${STAKE_STEM} bg-regolith-300`,
  },
};
/** Events among the tagged pins (conferences and talks) are white. */
const EVENT_STEM =
  'h-(--stem,48px) w-px -translate-x-(--shift) bg-[linear-gradient(var(--regolith-100),color-mix(in_srgb,var(--regolith-100)_20%,transparent))] group-data-hang:bg-[linear-gradient(to_top,var(--regolith-100),color-mix(in_srgb,var(--regolith-100)_20%,transparent))]';
const TONES = {
  surveyed: {
    tag: `${TAG} ${HANG.tag} border-neon text-regolith-100 ${lit('neon')}`,
    stem: `${STEM} bg-[linear-gradient(var(--neon),color-mix(in_srgb,var(--neon)_20%,transparent))] group-data-hang:bg-[linear-gradient(to_top,var(--neon),color-mix(in_srgb,var(--neon)_20%,transparent))]`,
    foot: `${FOOT} ${HANG.foot} bg-neon`,
  },
  summit: {
    tag: `${TAG} ${HANG.tag} border-neon-2 text-regolith-100 ${lit('neon-2')}`,
    stem: `${STEM} bg-[linear-gradient(var(--neon-2),color-mix(in_srgb,var(--neon-2)_20%,transparent))] group-data-hang:bg-[linear-gradient(to_top,var(--neon-2),color-mix(in_srgb,var(--neon-2)_20%,transparent))]`,
    foot: `${FOOT} ${HANG.foot} bg-neon-2`,
  },
  event: {
    tag: `${TAG} ${HANG.tag} border-regolith-100 text-regolith-100 ${NEUTRAL}`,
    stem: EVENT_STEM,
    foot: `${FOOT} ${HANG.foot} bg-regolith-100 drop-shadow-none`,
  },
  planned: {
    tag: `${TAG} border-dashed border-regolith-400 text-regolith-300 ${lit('neon')}`,
    stem: `${STEM} bg-[repeating-linear-gradient(var(--regolith-400)_0_3px,transparent_3px_6px)]`,
    foot: `${FOOT} border border-regolith-400 bg-transparent`,
  },
};

/** Scan length, in milliseconds. */
const SCAN_MS = 1800;

/**
 * First screen: name, pitch, cartouche, and the career terrain drawn on a canvas.
 * Pins are absolutely positioned buttons placed over the projected milestones.
 */
@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Cartouche],
})
export class Hero {
  private readonly hero = viewChild.required<ElementRef<HTMLElement>>('hero');
  private readonly terrain = viewChild.required<ElementRef<HTMLDivElement>>('terrain');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly unsurveyed = viewChild.required<ElementRef<HTMLSpanElement>>('unsurveyed');
  private readonly pinRefs = viewChildren<ElementRef<HTMLButtonElement>>('pin');

  protected readonly year = new Date().getFullYear();
  protected readonly count = MILESTONES.length;
  protected readonly pins = ALL_MILESTONES;
  protected readonly selected = signal<Milestone | null>(null);

  private readonly now = nowT();
  private readonly ridge: [number, number][] = [
    [T0, 0],
    [2020.2, 0],
    ...MILESTONES.map((m) => [m.t, m.alt as number] as [number, number]),
    [this.now, MILESTONES.length],
  ];
  private readonly reduceMotion =
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  private geometry: Geometry | null = null;
  private colors: (typeof PALETTE & { neon: string; neon2: string }) | null = null;
  private progress = this.reduceMotion ? 1 : 0;
  private frame = 0;
  /** Pins revealed by the scan and kept at this screen size, in the order of `pins`. */
  private shown: boolean[] = [];
  /** Where each milestone stands on the terrain, horizontally. */
  private footX: number[] = [];
  /** Indexes of the tagged pins, in the order their tags are laid out. */
  private readonly tagOrder = this.pins
    .map((m, i) => ({
      m,
      i,
      rank: FIRST.includes(m.code)
        ? FIRST.indexOf(m.code)
        : (m.kind === 'event' ? (m.talk ? 2 : 1) : 0) * this.pins.length + i + FIRST.length,
    }))
    .filter(({ m }) => m.pin)
    .sort((a, b) => a.rank - b.rank)
    .map(({ i }) => i);
  /** Tag sizes, measured once the brand fonts are in. */
  private tagSizes: [number, number][] = [];
  /** What tags must keep clear of, in terrain coordinates, and the terrain width it was read at. */
  private obstacles: Box[] = [];
  private obstaclesWidth = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof Relief === 'undefined') return;
      const terrain = this.terrain().nativeElement;
      const resize = new ResizeObserver(() => this.draw());
      resize.observe(terrain);

      // The pointer above the terrain reads the nearest milestone.
      const hero = this.hero().nativeElement;
      const move = (event: PointerEvent) => {
        const geometry = this.geometry;
        // Not under the pins, the HUD, the cartouche or a link.
        const target = event.target as HTMLElement;
        if (!geometry || this.progress < 1 || target.closest('button, a, aside, [aria-live]'))
          return;
        const box = terrain.getBoundingClientRect();
        if (event.clientY < box.top + 40) return;
        const x = event.clientX - box.left;
        let nearest: Milestone | null = null;
        let distance = 40;
        this.pinRefs().forEach((ref, i) => {
          const d = Math.abs(this.footX[i] - x);
          if (this.shown[i] && d < distance) {
            distance = d;
            nearest = this.pins[i];
          }
        });
        if (nearest) this.select(nearest);
      };
      const leave = () => {
        if (this.pinRefs().some((p) => p.nativeElement === document.activeElement)) return;
        this.select(null);
      };
      hero.addEventListener('pointermove', move, { passive: true });
      hero.addEventListener('mouseleave', leave);

      destroyRef.onDestroy(() => {
        resize.disconnect();
        cancelAnimationFrame(this.frame);
        hero.removeEventListener('pointermove', move);
        hero.removeEventListener('mouseleave', leave);
      });

      // Year labels are drawn in Martian Mono: wait for it before the first frame.
      document.fonts.ready.then(() => this.scan());
    });
  }

  protected tone(m: Milestone) {
    if (m.planned) return TONES.planned;
    if (m.highlight) return TONES.summit;
    return TONES[m.kind === 'summit' || m.kind === 'event' ? m.kind : 'surveyed'];
  }

  protected stake(m: Milestone) {
    return STAKES[m.kind === 'job' || m.kind === 'event' ? m.kind : 'cert'];
  }

  protected select(m: Milestone | null): void {
    this.selected.set(m);
    this.rove();
  }

  /** Arrow keys, Home and End move the focus along the pins on screen. */
  protected moveFocus(event: KeyboardEvent, i: number): void {
    const open = this.pins.map((_, j) => j).filter((j) => this.shown[j]);
    const at = open.indexOf(i);
    const keys: Record<string, number | undefined> = {
      ArrowRight: open[at + 1],
      ArrowUp: open[at + 1],
      ArrowLeft: open[at - 1],
      ArrowDown: open[at - 1],
      Home: open[0],
      End: open.at(-1),
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const j = keys[event.key];
    if (j !== undefined) this.pinRefs()[j].nativeElement.focus();
  }

  /** One tab stop for the whole terrain: the selected pin, or else the first one on screen. */
  private rove(): void {
    const selected = this.pins.findIndex((m) => m === this.selected());
    const stop = this.shown[selected] ? selected : this.shown.indexOf(true);
    this.pinRefs().forEach((ref, i) => (ref.nativeElement.tabIndex = i === stop ? 0 : -1));
  }

  /** The one signature moment: the terrain is scanned once, from 2020 to today. */
  private scan(): void {
    this.tagSizes = [];
    this.obstaclesWidth = 0;
    if (this.reduceMotion) {
      this.progress = 1;
      this.draw();
      return;
    }
    const start = performance.now();
    const tick = (time: number) => {
      const u = Math.max(0, Math.min(1, (time - start) / SCAN_MS));
      this.progress = u >= 1 ? 1 : 1 - Math.pow(2, -10 * u);
      this.draw();
      if (u < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  /** The neons come from the tokens; read once, not on every frame of the scan. */
  private palette() {
    if (!this.colors) {
      const css = getComputedStyle(document.documentElement);
      this.colors = {
        ...PALETTE,
        neon: css.getPropertyValue('--neon').trim(),
        neon2: css.getPropertyValue('--neon-2').trim(),
      };
    }
    return this.colors;
  }

  private draw(): void {
    // Same 860px threshold as the md breakpoint in styles.css.
    const narrow = this.terrain().nativeElement.clientWidth < 860;
    this.geometry = Relief.isoTerrain(this.canvas().nativeElement, {
      t0: T0,
      t1: T1,
      now: this.now,
      ridge: this.ridge,
      altMax: MILESTONES.length,
      craters: CRATERS,
      seed: 2027,
      perYear: narrow ? 5 : 8,
      depth: narrow ? 16 : 24,
      ridgeZ: RIDGE_Z,
      pad: narrow ? { l: 12, r: 12, t: 96, b: 34 } : { l: 40, r: 40, t: 118, b: 40 },
      alignX: narrow ? 0.5 : 0.62,
      labelEvery: narrow ? 2 : 1,
      colors: this.palette(),
      progress: this.progress,
    });
    this.placePins(this.geometry, narrow);
  }

  private placePins(geometry: Geometry, narrow: boolean): void {
    const pins = this.pinRefs().map((ref) => ref.nativeElement);
    const feet = this.pins.map((m) =>
      geometry.project(m.t, RIDGE_Z, m.planned ? 0 : geometry.height(m.t, RIDGE_Z)),
    );
    const { stems, shifts, dots, below } = this.layout(pins, feet, geometry);
    this.footX = feet.map(([x]) => x);
    pins.forEach((el, i) => {
      const m = this.pins[i];
      // Stakes would crowd a narrow terrain: there, only the tagged pins stay.
      const kept = m.pin || !narrow;
      const reached = this.progress >= (m.t - T0) / (T1 - T0) - 0.002;
      this.shown[i] = reached && kept;
      el.hidden = !kept;
      el.style.left = feet[i][0] + shifts[i] + 'px';
      el.style.top = feet[i][1] + 'px';
      el.style.opacity = reached ? '1' : '0';
      el.style.transition = this.reduceMotion ? 'none' : 'opacity 200ms cubic-bezier(0.16,1,0.3,1)';
      el.style.setProperty('--stem', stems[i] + 'px');
      el.style.setProperty('--shift', shifts[i] + 'px');
      // The taller the stem, the lower the pin: its stem passes behind the tags it climbs past.
      el.style.zIndex = m.pin && !dots[i] ? String(LADDER.length - LADDER.indexOf(stems[i])) : '';
      el.toggleAttribute('data-dot', dots[i]);
      el.toggleAttribute('data-hang', below[i]);
    });
    this.rove();
    const label = this.unsurveyed().nativeElement;
    const [x, y] = geometry.project(2029.6, 0.55, 0);
    label.style.left = x + 'px';
    label.style.top = y + 10 + 'px';
    label.style.opacity = this.progress > 0.75 ? '1' : '0';
  }

  /**
   * Stem lengths: each tag climbs (or, hanging, goes down) the ladder until it is clear of the
   * other tags and of the obstacles. Stakes then take a height that keeps their cap clear of the
   * tags.
   */
  private layout(pins: HTMLButtonElement[], feet: [number, number][], geometry: Geometry) {
    const terrain = this.terrain().nativeElement;
    if (!this.tagSizes.length) {
      // A dot hides its tag: show them all for the time of the measure.
      pins.forEach((el) => el.removeAttribute('data-dot'));
      this.tagSizes = pins.map((el) => {
        const tag = el.querySelector<HTMLElement>('[data-tag]');
        return [tag?.offsetWidth ?? 0, tag?.offsetHeight ?? 0];
      });
    }
    if (this.obstaclesWidth !== terrain.clientWidth) {
      this.obstaclesWidth = terrain.clientWidth;
      this.obstacles = this.readObstacles(terrain);
    }

    // The front edge of the terrain is a straight line: its height at any x.
    const [x0, y0] = geometry.project(T0, 1, 0);
    const [x1, y1] = geometry.project(T1, 1, 0);
    const edge = (x: number) => y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);

    const stems = this.pins.map(() => 0);
    const shifts = this.pins.map(() => 0);
    const dots = this.pins.map(() => false);
    const below = this.pins.map(() => false);
    const boxes: Box[] = [];
    for (const i of this.tagOrder) {
      const m = this.pins[i];
      const [x, y] = feet[i];
      const [w, h] = this.tagSizes[i];
      // Events hang below the ridge, unless they are put forward; a tag with no room on its
      // own side tries the other one. Only a main pin may, as a last resort, cover the text.
      const hangs = m.kind === 'event' && !m.highlight;
      // A hanging tag stays above the front edge of the terrain, where the years are written.
      const floor = (box: Box) => edge((box.l + box.r) / 2);
      const at = ({ stem, shift, hang }: Place): Box => {
        const top = hang ? y + FOOT_H + stem - 3 : y - FOOT_H - stem - h;
        return { l: x + shift - w / 2, r: x + shift + w / 2, t: top, b: top + h };
      };
      const flag = Math.max(0, w / 2 - FLAG_INSET);
      const places = (m.planned ? [hangs] : [hangs, !hangs]).flatMap((hang) =>
        LADDER.flatMap((stem) => [0, flag, -flag].map((shift) => ({ stem, shift, hang }))),
      );
      const fits = (place: Place, obstacles: Box[]) => {
        const box = at(place);
        return (
          (!place.hang || box.b + GAP <= floor(box)) &&
          boxes.every((o) => apart(box, o)) &&
          obstacles.every((o) => apart(box, o))
        );
      };
      let place = places.find((option) => fits(option, this.obstacles));
      if (!place && FIRST.includes(m.code)) {
        const own = places.filter((option) => option.hang === hangs);
        place = own.find((option) => fits(option, [])) ?? own[0];
      }
      if (!place) {
        dots[i] = true;
        stems[i] = DOT_STEM;
        continue;
      }
      stems[i] = place.stem;
      shifts[i] = place.shift;
      below[i] = place.hang;
      boxes.push(at(place));
    }

    let turn = 0;
    this.pins.forEach((m, i) => {
      if (m.pin) return;
      const [x, y] = feet[i];
      const heights = STAKE_STEMS.map((_, k) => STAKE_STEMS[(turn + k) % STAKE_STEMS.length]);
      turn++;
      stems[i] =
        heights.find((stem) => boxes.every((o) => !crosses(x, y - stem - FOOT_H, y, o))) ??
        STAKE_STEMS[0];
    });
    return { stems, shifts, dots, below };
  }

  /** The hero's lines of text, the cartouche and the HUD, in terrain coordinates. */
  private readObstacles(terrain: HTMLElement): Box[] {
    const origin = terrain.getBoundingClientRect();
    const hero = this.hero().nativeElement;
    const range = document.createRange();
    const rects = [...hero.querySelectorAll('h1, p')].flatMap((el) => {
      range.selectNodeContents(el);
      return [...range.getClientRects()];
    });
    for (const el of hero.querySelectorAll('aside, [aria-live]')) {
      rects.push(el.getBoundingClientRect());
    }
    return rects
      .filter((r) => r.width && r.height)
      .map((r) => ({
        l: r.left - origin.left,
        r: r.right - origin.left,
        t: r.top - origin.top,
        b: r.bottom - origin.top,
      }));
  }
}
