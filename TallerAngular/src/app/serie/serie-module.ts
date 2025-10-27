import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Detalle } from './detalle/detalle';
import { SeriesList } from './series-list/series-list';



@NgModule({
  declarations: [
   
    Detalle,
    SeriesList
  ],
  imports: [
    CommonModule
  ],
  exports:[SeriesList,Detalle]
})
export class SerieModule { }
