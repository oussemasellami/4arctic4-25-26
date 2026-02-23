import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListSuggestionComponent } from './list-suggestion/list-suggestion.component';
import { AddformComponent } from './addform/addform.component';
import { NotfoundComponent } from './notfound/notfound.component';
import { UpdateComponent } from './update/update.component';

const routes:Routes=[
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home',component:HomeComponent},
  {path:'list',component:ListSuggestionComponent},
  {path:'ajouter',component:AddformComponent},
  {path:'update/:id',component:UpdateComponent},
  {path:'annonce',loadChildren:()=>import('./annonce/annonce-module.module').then(m=>m.AnnonceModuleModule)},
  {path:'**',component:NotfoundComponent}
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
      RouterModule.forRoot(routes),
  ],
  exports:[RouterModule]
})
export class AppRoutingModule { }
