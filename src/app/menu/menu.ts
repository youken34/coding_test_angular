import { Component, computed, signal } from '@angular/core';
import { FOOTBALLERS } from '../footballers/footballers.data';
import { Footballer } from '../footballers/footballers.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu.html',
  styleUrl: './menu.sass',
})
export class Menu {
  footballers = signal<Footballer[]>(FOOTBALLERS);

  footballersByContinent = computed(() => {
    const grouped: Record<string, Footballer[]> = {};
    for (const f of this.footballers()) {
      if (!grouped[f.continent]) grouped[f.continent] = [];
      grouped[f.continent].push(f);
    }
    return grouped;
  });

  get continents() {
    return Object.keys(this.footballersByContinent());
  }
}
