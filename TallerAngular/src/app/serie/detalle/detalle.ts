import { Component, Input } from '@angular/core';
import { Serie } from '../serie';

@Component({
  selector: 'app-detalle',
  standalone: false,
  templateUrl: './detalle.html',
  styleUrls: ['./detalle.css'], 
})
export class Detalle {
  @Input() serieSeleccionada?: Serie; 
}
