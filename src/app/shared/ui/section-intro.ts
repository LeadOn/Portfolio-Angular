import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Opening row of a section: the title on the left, a short lede on the right.
 * Translate the texts with `i18n-heading` and `i18n-lede` on the host element.
 */
@Component({
  selector: 'div[appSectionIntro]',
  template: `
    <h2
      class="col-[1/span_7] text-region leading-[1.05] font-bold tracking-[-0.01em] text-balance font-stretch-112% max-md:col-span-full"
      [id]="headingId()"
    >
      {{ heading() }}
    </h2>
    <p
      class="col-[8/span_5] max-w-[46ch] text-pretty text-regolith-300 max-md:col-span-full max-md:mt-4"
    >
      {{ lede() }}
    </p>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'col-span-full mb-[clamp(2.5rem,5vw,4rem)] grid grid-cols-12 items-end gap-x-gutter',
  },
})
export class SectionIntro {
  /** Referenced by the section's `aria-labelledby`. */
  readonly headingId = input.required<string>();
  readonly heading = input.required<string>();
  readonly lede = input.required<string>();
}
