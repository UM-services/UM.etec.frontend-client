import { Routes } from '@angular/router';

export const ALUMNOS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/alumnos-layout/alumnos-layout.component').then(m => m.AlumnosLayoutComponent),
    children: [
      {
        path: 'alta',
        loadComponent: () => import('./components/alumno-alta/alumno-alta.component').then(m => m.AlumnoAltaComponent)
      },
      {
        path: 'cambio-estado',
        loadComponent: () => import('./components/alumno-cambio-estado/alumno-cambio-estado.component').then(m => m.AlumnoCambioEstadoComponent)
      },
      {
        path: 'carreras',
        loadComponent: () => import('./components/alumno-carreras/alumno-carreras.component').then(m => m.AlumnoCarrerasComponent)
      },
      { path: '', redirectTo: 'alta', pathMatch: 'full' }
    ]
  }
];


