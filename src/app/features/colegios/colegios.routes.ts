import { Routes } from '@angular/router';
import { ColegioListComponent } from './components/colegio-list/colegio-list.component';
import { ColegioFormComponent } from './components/colegio-form/colegio-form.component';

export const COLEGIO_ROUTES: Routes = [
  { path: '', component: ColegioListComponent },
  { path: 'new', component: ColegioFormComponent },
  { path: ':facId/:colId/edit', component: ColegioFormComponent }
];
