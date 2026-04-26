import { Routes } from '@angular/router';
import { InstitucionListComponent } from './components/institucion-list/institucion-list.component';
import { InstitucionFormComponent } from './components/institucion-form/institucion-form.component';

export const INSTITUCION_ROUTES: Routes = [
  { path: '', component: InstitucionListComponent },
  { path: 'new', component: InstitucionFormComponent },
  { path: ':ttiId/:insId/edit', component: InstitucionFormComponent }
];
