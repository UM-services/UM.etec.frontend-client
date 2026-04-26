import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, RouterOutlet } from '@angular/router';

import { PersonaService } from '../../../../core/services/persona.service';
import { DocumentoService } from '../../../../core/services/documento.service';
import { AluLegService } from '../../services/aluleg.service';
import { AlumnoContextService } from '../../services/alumno-context.service';
import { Documento } from '../../../../shared/models/documento.model';

@Component({
  selector: 'app-alumnos-layout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, RouterOutlet],
  template: `
    <div class="mb-6 space-y-6">
      
      <!-- Buscador Global Anclado -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 class="text-lg font-medium text-gray-900">Contexto del Alumno</h2>
        </div>
        <div class="p-6 bg-white">
          <div class="flex gap-4 items-end">
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-1">Nro. Documento (perID)</label>
              <input type="number" [formControl]="searchPerID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" placeholder="Ej. 12345678">
            </div>
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-1">Tipo Doc (docID)</label>
              <select [formControl]="searchDocID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                <option [ngValue]="null">Seleccione Tipo Doc</option>
                <option *ngFor="let doc of documentos()" [value]="doc.docId">{{ doc.nombre }}</option>
              </select>
            </div>
            <button (click)="buscar()" class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 shadow-sm transition-colors flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              Buscar / Anclar
            </button>
            <button *ngIf="context.persona()" (click)="limpiar()" class="px-4 py-2 bg-gray-100 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-200 shadow-sm transition-colors flex items-center gap-2">
              Limpiar Contexto
            </button>
          </div>
        </div>
      </div>

      <!-- Tarjeta de Información del Alumno (Sólo si hay contexto) -->
      <div *ngIf="context.persona()" class="bg-gradient-to-r from-indigo-800 to-indigo-900 rounded-lg shadow-md overflow-hidden text-white flex items-center p-4 gap-4">
        <div class="bg-indigo-700 p-3 rounded-full">
          <svg class="w-8 h-8 text-indigo-100" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
        </div>
        <div class="flex-1 flex justify-between items-center">
          <div>
            <h2 class="text-xl font-bold tracking-wide">{{ context.persona()?.apellido }}, {{ context.persona()?.nombre }}</h2>
            <div class="flex gap-4 mt-1 text-indigo-200 text-sm">
              <span><span class="font-semibold text-indigo-100">Doc:</span> {{ context.persona()?.perId }}</span>
              <span><span class="font-semibold text-indigo-100">Legajo:</span> {{ context.legajo()?.legID || 'Sin Legajo Activo (Requiere Alta)' }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Navegación Interna del Módulo Alumnos -->
      <div *ngIf="context.persona()" class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div class="bg-white flex border-b border-gray-200">
          <a routerLink="alta" routerLinkActive="border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50 font-semibold" class="px-6 py-3 text-sm font-medium text-gray-500 hover:text-indigo-600 hover:bg-gray-50 transition-colors">
            Alta / Gestión de Legajo
          </a>
          <a routerLink="cambio-estado" routerLinkActive="border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50 font-semibold" class="px-6 py-3 text-sm font-medium text-gray-500 hover:text-indigo-600 hover:bg-gray-50 transition-colors">
            Cambio de Estado
          </a>
          <a routerLink="carreras" routerLinkActive="border-b-2 border-indigo-600 text-indigo-600 bg-indigo-50 font-semibold" class="px-6 py-3 text-sm font-medium text-gray-500 hover:text-indigo-600 hover:bg-gray-50 transition-colors">
            Carreras por Alumno
          </a>
        </div>
      </div>

    </div>

    <!-- Contenido Dinámico de los Formularios (Alta, Cambio Estado, Carreras) -->
    <div class="mt-4 relative">
       <div *ngIf="!context.persona()" class="absolute inset-0 z-10 bg-white/60 backdrop-blur-sm flex items-center justify-center rounded-lg min-h-[300px]">
          <div class="text-center p-6 bg-white shadow-lg rounded-xl border border-indigo-100 max-w-sm">
             <div class="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
             </div>
             <h3 class="text-lg font-bold text-gray-900">Contexto Requerido</h3>
             <p class="text-sm text-gray-500 mt-2">Busque y ancle a un alumno usando el panel superior para habilitar este formulario.</p>
          </div>
       </div>
       <router-outlet></router-outlet>
    </div>
  `
})
export class AlumnosLayoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private personaService = inject(PersonaService);
  private aluLegService = inject(AluLegService);
  private documentoService = inject(DocumentoService);
  
  // Public to be accessed in the template easily
  context = inject(AlumnoContextService);

  documentos = signal<Documento[]>([]);
  searchPerID = this.fb.control<number | null>(null);
  searchDocID = this.fb.control<number | null>(null);

  ngOnInit() {
    this.documentoService.getAll().subscribe(data => this.documentos.set(data));
  }

  buscar() {
    const perID = this.searchPerID.value;
    const docID = this.searchDocID.value;

    if (perID && docID) {
      this.personaService.getById(docID, perID).subscribe({
        next: (persona) => {
          // Buscamos si tiene legajo activo
          this.aluLegService.getByPersona(perID, docID).subscribe({
            next: (legajos) => {
              if (legajos && legajos.length > 0) {
                this.context.setContext(persona, legajos[0]);
              } else {
                this.context.setContext(persona, null);
              }
            },
            error: () => {
              this.context.setContext(persona, null);
            }
          });
        },
        error: () => {
          alert('No se encontró a la persona en el sistema. Registre la Persona primero.');
          this.context.clearContext();
        }
      });
    } else {
      alert('Debe ingresar Nro y Tipo de Documento.');
    }
  }

  limpiar() {
    this.context.clearContext();
    this.searchPerID.reset();
    this.searchDocID.reset();
  }
}

