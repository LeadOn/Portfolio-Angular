import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { Repository, fetchRepositories } from '../../shared/data/github';
import { PROFILE } from '../../shared/data/profile';
import { Button } from '../../shared/ui/button';
import { Section } from '../../shared/ui/section';
import { SectionIntro } from '../../shared/ui/section-intro';

/** Public GitHub repositories, read live from the API once the section nears the viewport. */
@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Section, SectionIntro, Button],
})
export class Projects {
  protected readonly profile = PROFILE;
  protected readonly noDescription = $localize`:@@projects.noDesc:Sans description.`;
  protected readonly state = signal<'loading' | 'ready' | 'error'>('loading');
  protected readonly repositories = signal<Repository[]>([]);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const abort = new AbortController();
    inject(DestroyRef).onDestroy(() => abort.abort());

    // The GitHub call only starts when the section approaches the screen.
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return void this.load(abort.signal);
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          this.load(abort.signal);
        },
        { rootMargin: '800px 0px' },
      );
      observer.observe(host);
      abort.signal.addEventListener('abort', () => observer.disconnect());
    });
  }

  private async load(signal: AbortSignal): Promise<void> {
    try {
      this.repositories.set(await fetchRepositories(signal));
      this.state.set('ready');
    } catch {
      if (!signal.aborted) this.state.set('error');
    }
  }
}
