import { Routes } from '@angular/router';
import { TituloListComponent } from './components/titulo-list/titulo-list.component';
import { TituloFormComponent } from './components/titulo-form/titulo-form.component';

export const TITULO_ROUTES: Routes = [
  { path: '', component: TituloListComponent },
  { path: 'new', component: TituloFormComponent },
  { path: ':ttiId/:titId/edit', component: TituloFormComponent }
];
