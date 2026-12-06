import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../../shared/data/profile';
import { Cartouche } from '../../shared/ui/cartouche';
import { Section } from '../../shared/ui/section';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Section, Cartouche],
})
export class Contact {
  protected readonly profile = PROFILE;
}
