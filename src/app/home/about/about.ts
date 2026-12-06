import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Section } from '../../shared/ui/section';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Section],
})
export class About {
  /** Three angles, each backed by a proof; `light` brightens the symbol (summit, base). */
  protected readonly angles = [
    {
      icon: '#s-summit',
      light: true,
      title: $localize`:@@about.a1.title:L'IA, de ServiceNow Otto à tout le marché`,
      body: $localize`:@@about.a1.body:Expert d'Otto et de toute l'IA de la plateforme ServiceNow, comme des principales solutions du marché : pour chaque cas d'usage, le modèle et le harnais agentique les plus optimisés, jusqu'en production.`,
      proof: $localize`:@@about.a1.proof:Lauréat du Hackathon IA ServiceNow 2026, avec Bouygues Telecom`,
    },
    {
      icon: '#s-geo',
      light: false,
      title: $localize`:@@about.a2.title:L'architecte qui code`,
      body: $localize`:@@about.a2.body:CTA ServiceNow, et aussi .NET / C#, Azure, Docker et Kubernetes : le pont entre la plateforme et l'ingénierie.`,
      proof: $localize`:@@about.a2.proof:Certified Technical Architect, juin 2025 · diplôme full-stack DIIAGE`,
    },
    {
      icon: '#s-base',
      light: true,
      title: $localize`:@@about.a3.title:Innovation & conseil`,
      body: $localize`:@@about.a3.body:Des idées transformées en démonstrateurs, en POC et en supports d'avant-vente qui font décider.`,
      proof: $localize`:@@about.a3.proof:Innovation Lab Manager chez Yunit depuis avril 2024`,
    },
  ];

  protected readonly layers = [
    {
      name: 'ServiceNow (CTA)',
      years: $localize`:@@about.years6:6 ans`,
      detail: $localize`:@@about.l.now:ITSM, SecOps, App Engine, Service Portal, Performance Analytics`,
    },
    {
      name: 'Agile',
      years: $localize`:@@about.years6:6 ans`,
      detail: $localize`:@@about.l.agile:Azure DevOps, ServiceNow Agile, sur de nombreux projets`,
    },
    {
      name: 'C# / .NET',
      years: $localize`:@@about.years45:4,5 ans`,
      detail: $localize`:@@about.l.csharp:API et passerelles ASP.NET, EF Core, paquets NuGet`,
    },
    {
      name: 'Microsoft Azure',
      years: $localize`:@@about.years4:4 ans`,
      detail: $localize`:@@about.l.azure:Functions, Cognitive Services, Kubernetes`,
    },
    {
      name: 'Docker / Kubernetes',
      years: $localize`:@@about.years4:4 ans`,
      detail: $localize`:@@about.l.docker:Dockerfile, Compose, clusters et gestion des pods`,
    },
  ];
}
