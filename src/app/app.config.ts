import {
  ApplicationConfig,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  provideClientHydration,
  withI18nSupport,
  withIncrementalHydration,
} from '@angular/platform-browser';
import { applySeo } from './seo';

/**
 * The page is prerendered at build time (one per language), then hydrated: text shows before the JS.
 * Incremental hydration: `@defer (hydrate …)` blocks stay inert until their trigger fires;
 * a click made before that is replayed once the block is hydrated.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withI18nSupport(), withIncrementalHydration()),
    provideAppInitializer(applySeo),
  ],
};
