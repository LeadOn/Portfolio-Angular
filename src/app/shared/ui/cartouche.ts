import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { PROFILE } from '../data/profile';
import { Button } from './button';

/**
 * The identity cartouche (photo, CVs, profiles), styled like the title block of a map.
 * Applied to an `<aside>`: the grid of the page that hosts it picks its column.
 * `survey` adds the survey facts (role, period, base) and the contact button of the first screen.
 */
@Component({
  selector: 'aside[appCartouche]',
  templateUrl: './cartouche.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, Button],
  host: {
    class:
      'm-1 border-2 border-regolith-200 bg-regolith-850 text-regolith-100 shadow-cartouche outline outline-offset-3 outline-regolith-500',
  },
})
export class Cartouche {
  readonly survey = input(false, { transform: booleanAttribute });

  protected readonly profile = PROFILE;
  protected readonly facts = [
    { term: $localize`:@@hero.dtRole:Rôle`, value: 'CTA ServiceNow', mono: false },
    {
      term: $localize`:@@hero.dtSurveyed:Relevé`,
      value: `2020 → ${new Date().getFullYear()}`,
      mono: true,
    },
    { term: $localize`:@@hero.dtBase:Base`, value: 'France', mono: false },
  ];
  protected readonly links = [
    { name: 'LinkedIn', url: PROFILE.linkedin },
    { name: 'GitHub', url: PROFILE.github },
    { name: 'YouTube', url: PROFILE.youtube },
  ];
}
