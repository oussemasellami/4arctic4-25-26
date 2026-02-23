import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AnnonceComponent } from './annonce.component';
import { ListAnnComponent } from './list-ann/list-ann.component';
import { AddAnnComponent } from './add-ann/add-ann.component';

const r: Routes = [
  {
    path: '',
    component: AnnonceComponent,
    children: [
      { path: 'list', component: ListAnnComponent },
      { path: 'add', component: AddAnnComponent },
    ],
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(r)],
  exports: [RouterModule],
})
export class AnnonceRoutingModule {}
