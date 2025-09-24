import { Component, signal } from '@angular/core';
import { Footballer } from '../footballers/footballers.model';
import { FOOTBALLERS } from '../footballers/footballers.data';
import { CommonModule } from '@angular/common';
import { FootballersService } from '../footballers/footballers.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.sass',
})
export class Header {
  footballers = signal<Footballer[]>(FOOTBALLERS);
  constructor(public footballersService: FootballersService) {}
}
