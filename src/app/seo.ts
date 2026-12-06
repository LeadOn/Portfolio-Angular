import { DOCUMENT } from '@angular/common';
import { LOCALE_ID, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PROFILE, SITE_URL } from './shared/data/profile';

/**
 * Head metadata for search engines and link previews, in the language of the build:
 * title, description, canonical URL, Open Graph, Twitter card and schema.org `Person` data.
 * Runs at bootstrap. Prerendering writes it into the static HTML; in the browser it finds
 * every tag already in place and only updates it, so nothing is duplicated.
 */
export function applySeo(): void {
  const document = inject(DOCUMENT);
  const meta = inject(Meta);
  const english = inject(LOCALE_ID).startsWith('en');

  const title = $localize`:@@meta.title:Valentin Virot · Architecte technique ServiceNow (CTA), expert IA et full-stack`;
  const description = $localize`:@@meta.description:Valentin Virot (LeadOn), architecte technique certifié ServiceNow (CTA), lauréat du Hackathon IA ServiceNow 2026, speaker au World Forum Paris 2026. Je conçois les plateformes ServiceNow de bout en bout et j'y fais atterrir l'IA, d'Otto aux meilleurs modèles du marché.`;
  const url = SITE_URL + (english ? 'en/' : '');
  const image = `${SITE_URL}assets/img/og-${english ? 'en' : 'fr'}.jpg`;

  inject(Title).setTitle(title);
  meta.updateTag({ name: 'description', content: description });
  for (const [property, content] of [
    ['og:type', 'profile'],
    ['og:site_name', PROFILE.name],
    ['og:title', title],
    ['og:description', description],
    ['og:url', url],
    ['og:locale', english ? 'en_US' : 'fr_FR'],
    ['og:locale:alternate', english ? 'fr_FR' : 'en_US'],
    ['og:image', image],
    ['og:image:width', '1200'],
    ['og:image:height', '630'],
    [
      'og:image:alt',
      $localize`:@@seo.imageAlt:Premier écran du portfolio de Valentin Virot : nom, rôle, cartouche et relief de carrière`,
    ],
    ['profile:first_name', 'Valentin'],
    ['profile:last_name', 'Virot'],
    ['profile:username', PROFILE.handle],
  ]) {
    meta.updateTag({ property, content }, `property="${property}"`);
  }
  meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

  const canonical =
    document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
    document.createElement('link');
  canonical.rel = 'canonical';
  canonical.href = url;
  if (!canonical.isConnected) document.head.appendChild(canonical);

  const person = document.getElementById('person-data') ?? document.createElement('script');
  person.id = 'person-data';
  person.setAttribute('type', 'application/ld+json');
  person.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    url,
    image: `${SITE_URL}assets/img/avatar.jpg`,
    email: `mailto:${PROFILE.email}`,
    jobTitle: $localize`:@@seo.jobTitle:Architecte technique certifié ServiceNow (CTA)`,
    worksFor: { '@type': 'Organization', name: 'Yunit' },
    award: $localize`:@@seo.award:Lauréat du Hackathon IA ServiceNow 2026`,
    knowsAbout: [
      'ServiceNow',
      'ServiceNow Otto',
      $localize`:@@seo.agenticAi:IA agentique`,
      '.NET',
      'Microsoft Azure',
      'Kubernetes',
    ],
    address: { '@type': 'PostalAddress', addressCountry: 'FR' },
    sameAs: [PROFILE.linkedin, PROFILE.github, PROFILE.youtube],
  });
  if (!person.isConnected) document.head.appendChild(person);
}
