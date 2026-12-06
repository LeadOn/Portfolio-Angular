import { ChangeDetectionStrategy, Component } from '@angular/core';
import { About } from './about/about';
import { Certifications } from './certifications/certifications';
import { Contact } from './contact/contact';
import { Hero } from './hero/hero';
import { Itinerary } from './itinerary/itinerary';
import { Projects } from './projects/projects';

/** The single page: the hero, then one section per entry of the header navigation. */
@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Hero, About, Certifications, Itinerary, Projects, Contact],
})
export class Home {}
