import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnnonceRoutingModule } from './annonce-routing.module';
import { AnnonceComponent } from './annonce.component';
import { ListAnnComponent } from './list-ann/list-ann.component';
import { AddAnnComponent } from './add-ann/add-ann.component';



@NgModule({
  declarations: [
      AnnonceComponent,
    ListAnnComponent,
    AddAnnComponent,
  ],
  imports: [
    CommonModule,
    AnnonceRoutingModule
  ]
})
export class AnnonceModuleModule { }
