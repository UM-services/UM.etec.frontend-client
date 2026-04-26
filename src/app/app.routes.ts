import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/alumnos/alta', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/components/login/login.component').then(m => m.LoginComponent)
  },
  { 
    path: 'personas', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/personas/personas.routes').then(m => m.PERSONAS_ROUTES) 
  },
  { 
    path: 'instituciones', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/instituciones/instituciones.routes').then(m => m.INSTITUCION_ROUTES) 
  },
  { 
    path: 'colegios', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/colegios/colegios.routes').then(m => m.COLEGIO_ROUTES) 
  },
  { 
    path: 'titulos', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/titulos/titulos.routes').then(m => m.TITULO_ROUTES) 
  },
  { 
    path: 'documentos', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/documentos/documentos.routes').then(m => m.DOCUMENTO_ROUTES) 
  },
  { 
    path: 'naciones', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/naciones/naciones.routes').then(m => m.NACION_ROUTES) 
  },
  { 
    path: 'provincias', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/provincias/provincias.routes').then(m => m.PROVINCIA_ROUTES) 
  },
  { 
    path: 'localidades', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/localidades/localidades.routes').then(m => m.LOCALIDAD_ROUTES) 
  },
  { 
    path: 'profesiones', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/profesiones/profesiones.routes').then(m => m.PROFESION_ROUTES) 
  },
  { 
    path: 'autorizaciones', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/autorizaciones/autorizaciones.routes').then(m => m.AUTORIZACION_ROUTES) 
  },
  { 
    path: 'usuarios', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/usuarios/usuarios.routes').then(m => m.USUARIO_ROUTES) 
  },
  { 
    path: 'tareas', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/tareas/tareas.routes').then(m => m.TAREA_ROUTES) 
  },
  { 
    path: 'alumnos', 
    canActivate: [authGuard],
    loadChildren: () => import('./features/alumnos/alumnos.routes').then(m => m.ALUMNOS_ROUTES) 
  },
  {
    path: '**',
    loadComponent: () => import('./shared/components/placeholder/placeholder.component').then(m => m.PlaceholderComponent)
  }
];
