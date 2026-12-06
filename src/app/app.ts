import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { Home } from './home/home';
import { CV_LOCAL } from './shared/data/profile';
import { Button } from './shared/ui/button';

/** Page frame: survey ruler (header and navigation), footer and the fixed CV legend. */
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Home, Button],
})
export class App {
  protected readonly cv = CV_LOCAL;
  protected readonly year = new Date().getFullYear();
  /** Link to the other language: translated in the English build. */
  protected readonly otherLanguage = {
    href: $localize`:@@lang.otherHref:/en/`,
    code: $localize`:@@lang.otherCode:en`,
    label: $localize`:@@lang.otherLabel:EN`,
    name: $localize`:@@lang.otherName:English version`,
  };

  protected readonly nav = [
    { id: 'profile', label: $localize`:@@nav.profile:Profil` },
    { id: 'certifications', label: $localize`:@@nav.certifications:Certifications` },
    { id: 'itinerary', label: $localize`:@@nav.itinerary:Itinéraire` },
    { id: 'projects', label: $localize`:@@nav.projects:Ouvrages` },
    { id: 'contact', label: $localize`:@@nav.contact:Contact` },
  ];
  /** Section currently in view, underlined in the navigation. */
  protected readonly current = signal('');
  /** The fixed legend (CV) shows once the first screen is scrolled past. */
  protected readonly legendOn = signal(false);

  constructor() {
    const document = inject(DOCUMENT);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const spy = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && this.current.set(e.target.id)),
        { rootMargin: '-45% 0px -50% 0px' },
      );
      for (const { id } of this.nav) {
        const section = document.getElementById(id);
        if (section) spy.observe(section);
      }
      const legend = new IntersectionObserver(([e]) => this.legendOn.set(!e.isIntersecting), {
        threshold: 0.05,
      });
      const hero = document.querySelector('[data-hero]');
      if (hero) legend.observe(hero);
      destroyRef.onDestroy(() => {
        spy.disconnect();
        legend.disconnect();
      });
    });
  }
}
