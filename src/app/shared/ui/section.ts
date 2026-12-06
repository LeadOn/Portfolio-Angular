import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * A page section laid out on the 12-column survey grid.
 * Applied to a `<section>`, which keeps its own id, aria-labelledby and background tint.
 * `sheet` is the map-sheet reference printed in the top-right corner (`A1`, `B1`…).
 */
@Component({
  selector: 'section[appSection]',
  template: `
    <span
      class="absolute top-4 right-margin font-mono text-spot tracking-normal text-regolith-300 tabular-nums max-md:hidden"
      >VV · {{ sheet() }}</span
    >
    <div class="mx-auto grid w-full max-w-grid grid-cols-12 gap-x-gutter px-margin">
      <ng-content />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'relative border-b border-hairline py-[clamp(4.5rem,9vw,8rem)]' },
})
export class Section {
  readonly sheet = input.required<string>();
}
