import { Injectable, signal } from '@angular/core';
import { Footballer } from './footballers.model';

@Injectable({ providedIn: 'root' })
export class FootballersService {
  selectedFootballer = signal<Footballer | null>(null);

  selectFootballer(f: Footballer) {
    this.selectedFootballer.set(f);
  }
}
