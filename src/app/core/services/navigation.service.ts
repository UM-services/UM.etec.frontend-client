import { Injectable, signal, computed } from '@angular/core';

export interface MenuItem {
  label: string;
  route: string;
  icon?: string;
}

export interface MenuGroup {
  label: string;
  items: MenuItem[];
}

export interface AppModule {
  id: string;
  label: string;
  icon: string;
  groups: MenuGroup[];
}

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private readonly modules = signal<AppModule[]>([
    {
      id: 'datos-personales',
      label: 'Datos Personales',
      icon: 'user',
      groups: [
        {
          label: 'Académico',
          items: [
            { label: 'Alumnos (Personas)', route: '/personas', icon: 'users' }
          ]
        },
        {
          label: 'Configuración',
          items: [
            { label: 'Instituciones', route: '/instituciones' },
            { label: 'Colegios', route: '/colegios' },
            { label: 'Títulos', route: '/titulos' },
            { label: 'Documentos', route: '/documentos' },
            { label: 'Naciones', route: '/naciones' },
            { label: 'Provincias', route: '/provincias' },
            { label: 'Localidades', route: '/localidades' },
            { label: 'Profesiones', route: '/profesiones' }
          ]
        },
        {
          label: 'Seguridad',
          items: [
            { label: 'Usuarios', route: '/usuarios' },
            { label: 'Tareas', route: '/tareas' },
            { label: 'Autorizaciones', route: '/autorizaciones' }
          ]
        }
      ]
    },
    {
      id: 'alumnos',
      label: 'Alumnos',
      icon: 'graduation-cap',
      groups: [
        {
          label: 'Gestión',
          items: [
            { label: 'Alta de Alumnos', route: '/alumnos/alta' },
            { label: 'Cambio de Estado', route: '/alumnos/cambio-estado' },
            { label: 'Carreras por Alumno', route: '/alumnos/carreras' }
          ]
        },
        {
          label: 'Inscripciones',
          items: [
            { label: 'Matriculación', route: '/alumnos/matriculacion' },
            { label: 'Inscripción a Cursado', route: '/alumnos/inscripcion' }
          ]
        }
      ]
    },
    {
      id: 'examenes',
      label: 'Exámenes',
      icon: 'file-text',
      groups: [
        {
          label: 'Mesas',
          items: [
            { label: 'Inscripción a Examen', route: '/examenes/inscripcion' },
            { label: 'Verificación', route: '/examenes/verificacion' }
          ]
        }
      ]
    }
  ]);

  private readonly activeModuleId = signal<string>('datos-personales');

  readonly availableModules = computed(() => this.modules());
  
  readonly activeModule = computed(() => 
    this.modules().find(m => m.id === this.activeModuleId()) || this.modules()[0]
  );

  readonly currentGroups = computed(() => this.activeModule().groups);

  setActiveModule(moduleId: string) {
    if (this.modules().some(m => m.id === moduleId)) {
      this.activeModuleId.set(moduleId);
    }
  }
}
