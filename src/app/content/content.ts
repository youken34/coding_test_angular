import { Component } from '@angular/core';
import { FootballersService } from '../footballers/footballers.service';
import { CommonModule } from '@angular/common';
import { Footballer } from '../footballers/footballers.model';

@Component({
  selector: 'app-content',
  imports: [CommonModule],
  templateUrl: './content.html',
  styleUrl: './content.sass',
})
export class Content {
  constructor(public footballersService: FootballersService) {}
}
