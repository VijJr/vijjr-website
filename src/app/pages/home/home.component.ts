import { Component } from '@angular/core';
import { DISCIPLINES, Discipline, PROFILE, WORK, Work, workFor } from '../../data/portfolio';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  readonly profile = PROFILE;
  readonly disciplines = DISCIPLINES;
  readonly work = WORK;
  readonly featured = this.interleaveFeatured();

  /** Discipline under the pointer in the index; dims unrelated points on the map. */
  highlight: Discipline | null = null;

  /** Featured work ordered Software, Games, Robotics, Software, ... so the grid reads evenly. */
  private interleaveFeatured(): Work[] {
    const lanes = DISCIPLINES.map(d => workFor(d.id).filter(w => w.featured));
    const out: Work[] = [];
    for (let i = 0; lanes.some(l => i < l.length); i++) {
      for (const lane of lanes) if (lane[i]) out.push(lane[i]);
    }
    return out;
  }
}
