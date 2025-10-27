import { Component, OnInit,EventEmitter,Output } from '@angular/core';
import { Serie } from '../serie';
import { series } from '../into';
@Component({
  selector: 'app-series-list',
  standalone: false,
  templateUrl: './series-list.html',
  styleUrl: './series-list.css',
})
export class SeriesList implements OnInit {
   seriesList: Serie[] = [];
  averageSeasons: number = 0;

  ngOnInit() {
    this.seriesList = series;
    this.calculateAverage();
  }

  calculateAverage(): void {
    let total = 0;
    this.seriesList.forEach(s => total += s.seasons);
    this.averageSeasons = total / this.seriesList.length;
  }

  @Output() seleccionar = new EventEmitter<Serie>();
  
  
  onSelect(serie: Serie) {
    this.seleccionar.emit(serie);
  }
  
  

}
