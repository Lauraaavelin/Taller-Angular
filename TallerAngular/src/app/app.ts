import { Component, signal } from '@angular/core';
import { Serie } from './serie/serie';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  serieSeleccionada?: Serie;

  mostrarDetalle(serie: Serie) {
    this.serieSeleccionada = serie;
  }
}
