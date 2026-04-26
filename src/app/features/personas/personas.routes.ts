import { Routes } from '@angular/router';
import { PersonaListComponent } from './components/persona-list/persona-list.component';
import { PersonaFormComponent } from './components/persona-form/persona-form.component';
import { DomicilioFormComponent } from '../domicilios/components/domicilio-form/domicilio-form.component';
import { FamiliaManagerComponent } from '../familias/components/familia-manager/familia-manager.component';
import { NacimientoFormComponent } from '../nacimientos/components/nacimiento-form/nacimiento-form.component';

export const PERSONAS_ROUTES: Routes = [
  { path: '', component: PersonaListComponent },
  { path: 'new', component: PersonaFormComponent },
  { path: ':docId/:perId/edit', component: PersonaFormComponent },
  { path: ':docId/:perId/domicilio/edit', component: DomicilioFormComponent },
  { path: ':docId/:perId/familia/edit', component: FamiliaManagerComponent },
  { path: ':docId/:perId/nacimiento/edit', component: NacimientoFormComponent }
];
