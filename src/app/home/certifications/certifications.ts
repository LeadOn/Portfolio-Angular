import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Section } from '../../shared/ui/section';
import { SectionIntro } from '../../shared/ui/section-intro';

/** Shared kind of the CIS (implementation specialist) certifications. */
const CIS = $localize`:@@certs.cis:Certified Implementation Specialist`;

@Component({
  selector: 'app-certifications',
  templateUrl: './certifications.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Section, SectionIntro],
})
export class Certifications {
  protected readonly certifications = [
    { code: 'CIS-DF', title: 'CMDB & Data Foundations', kind: CIS, ym: '2026-06' },
    { code: 'CTA', title: 'Certified Technical Architect', kind: 'ServiceNow', ym: '2025-06' },
    { code: 'CIS-CSM', title: 'Customer Service Management', kind: CIS, ym: '2024-06' },
    { code: 'CAD', title: 'Certified Application Developer', kind: 'ServiceNow', ym: '2023-10' },
    { code: 'CIS-ITSM', title: 'IT Service Management', kind: CIS, ym: '2023-03' },
    { code: 'CSA', title: 'Certified System Administrator', kind: 'ServiceNow', ym: '2020-08' },
  ];

  protected readonly accreditations = [
    {
      title: 'GenAI RampCamp',
      kind: $localize`:@@certs.k2025:Knowledge 2025, Las Vegas`,
      ym: '2025-05',
    },
    {
      title: 'Partner Sales GenAI+',
      kind: $localize`:@@certs.k2024:Knowledge 2024, Las Vegas`,
      ym: '2024-05',
    },
    {
      title: 'Partner Sales ITSM',
      kind: $localize`:@@certs.partner:Accréditation partenaire`,
      ym: '',
    },
  ];
}
