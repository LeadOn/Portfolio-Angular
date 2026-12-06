import { RenderMode, ServerRoute } from '@angular/ssr';

/** A single page, prerendered at build time and served as a static file. */
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
