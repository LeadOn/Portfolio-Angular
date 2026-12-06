import { Directive, computed, input } from '@angular/core';

type Variant = 'primary' | 'secondary' | 'link';
type Size = 'md' | 'sm';

const BASE = [
  'inline-flex cursor-pointer items-center justify-center gap-[0.55rem] rounded-marker border-2 leading-[1.1]',
  'transition-[background-color,border-color,color,translate] duration-200 ease-snap active:translate-y-px',
  '[&>svg]:size-4 [&>svg]:shrink-0',
].join(' ');

const VARIANTS: Record<Variant, string> = {
  primary:
    'border-neon bg-neon font-demibold text-void-900 no-underline hover:border-white hover:bg-white',
  secondary: [
    'border-regolith-200 bg-transparent font-demibold text-regolith-100 no-underline',
    'hover:border-regolith-100 hover:bg-regolith-100 hover:text-void-900',
  ].join(' '),
  link: [
    'border-transparent bg-transparent font-medium text-neon-2 italic underline underline-offset-[0.25em]',
    'hover:text-regolith-100 hover:decoration-2',
  ].join(' '),
};

/** Target heights: 46px by default, 40px in the fixed legend. */
const SIZES: Record<Size, string> = {
  md: 'min-h-11.5 px-[1.1rem] py-[0.7rem] text-[0.95rem]',
  sm: 'min-h-10 px-[0.8rem] py-[0.45rem] text-[0.85rem]',
};

/** The link variant keeps the button height but almost no side padding. */
const LINK_SIZE = 'min-h-11.5 px-[0.2rem] py-[0.7rem] text-[0.95rem]';

/** Brand button, applied to a link: `<a appButton>`, `<a appButton="secondary">`, `<a appButton size="sm">`. */
@Directive({
  selector: 'a[appButton]',
  host: { '[class]': 'classes()' },
})
export class Button {
  readonly appButton = input<Variant | ''>('');
  readonly size = input<Size>('md');

  protected readonly classes = computed(() => {
    const variant = this.appButton() || 'primary';
    const size = variant === 'link' ? LINK_SIZE : SIZES[this.size()];
    return `${BASE} ${VARIANTS[variant]} ${size}`;
  });
}
