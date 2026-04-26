import { Component, inject, signal, OnInit, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EstadoAlumnoService } from '../../services/estadoalumno.service';
import { EstadoAlumno } from '../../models/estadoalumno.model';
import { AlumnoContextService } from '../../services/alumno-context.service';

import { FacultadService } from '../../../../core/services/facultad.service';
import { EstAlumnoService } from '../../../../core/services/estalumno.service';

import { Facultad } from '../../../../shared/models/facultad.model';
import { EstAlumno } from '../../../../shared/models/estalumno.model';

@Component({
  selector: 'app-alumno-cambio-estado',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div *ngIf="context.persona()" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Estado Actual y Formulario de Cambio -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 class="text-lg font-medium text-gray-900">Estado Actual y Nuevo Estado</h2>
        </div>
        
        <div class="p-6 space-y-6">
          <!-- Info Estado Actual -->
          <div class="bg-indigo-50 rounded-md p-4 border border-indigo-100">
            <h3 class="text-sm font-medium text-indigo-900 mb-2">Estado Activo</h3>
            <div *ngIf="estadoActual(); else noEstado" class="grid grid-cols-2 gap-4">
               <div>
                  <span class="block text-xs text-indigo-500 uppercase">Estado</span>
                  <span class="block text-lg font-semibold text-indigo-700">{{ getNombreEstado(estadoActual()?.estID) }}</span>
               </div>
               <div>
                  <span class="block text-xs text-indigo-500 uppercase">Fecha Desde</span>
                  <span class="block font-medium text-indigo-700">{{ estadoActual()?.fecha }}</span>
               </div>
            </div>
            <ng-template #noEstado>
              <p class="text-sm text-indigo-600">No hay un estado registrado para este alumno.</p>
            </ng-template>
          </div>

          <form [formGroup]="cambioForm" (ngSubmit)="guardarCambio()">
             <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Nuevo Estado</label>
                  <select formControlName="estID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                    <option [ngValue]="null">Seleccione Nuevo Estado...</option>
                    <option *ngFor="let est of estadosCatalogo()" [value]="est.estId">{{ est.nombre }}</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Fecha de Cambio</label>
                  <input type="date" formControlName="fecha" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Facultad</label>
                  <select formControlName="facID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" [ngClass]="{'bg-gray-50': cambioForm.get('facID')?.disabled}">
                    <option [ngValue]="null">Seleccione...</option>
                    <option *ngFor="let fac of facultades()" [value]="fac.facId">{{ fac.nombre }}</option>
                  </select>
                </div>
             </div>
             
             <div class="mt-6 flex justify-end gap-3">
                <button type="submit" [disabled]="cambioForm.invalid" class="w-full sm:w-auto px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-emerald-400 flex justify-center items-center gap-2">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                  Aplicar Nuevo Estado
                </button>
             </div>
          </form>
        </div>
      </div>

      <!-- Historial de Estados -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 class="text-lg font-medium text-gray-900">Historial de Estados</h2>
        </div>
        <div class="flex-1 overflow-y-auto p-0 max-h-[500px]">
           <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50 sticky top-0">
                <tr>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                  <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr *ngFor="let h of historico()">
                  <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ h.fecha }}</td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                      {{ getNombreEstado(h.estID) }}
                    </span>
                  </td>
                </tr>
                <tr *ngIf="historico().length === 0">
                  <td colspan="2" class="px-6 py-8 text-center text-sm text-gray-500">No hay historial registrado.</td>
                </tr>
              </tbody>
           </table>
        </div>
      </div>

    </div>
  `
})
export class AlumnoCambioEstadoComponent implements OnInit {
  private fb = inject(FormBuilder);
  private estadoService = inject(EstadoAlumnoService);
  private facultadService = inject(FacultadService);
  private estAlumnoService = inject(EstAlumnoService);
  
  context = inject(AlumnoContextService);

  facultades = signal<Facultad[]>([]);
  estadosCatalogo = signal<EstAlumno[]>([]);

  estadoActual = signal<EstadoAlumno | null>(null);
  historico = signal<EstadoAlumno[]>([]);

  cambioForm = this.fb.group({
    estID: [null as number | null, Validators.required],
    fecha: [new Date().toISOString().split('T')[0], Validators.required],
    facID: [{ value: 1, disabled: true }, Validators.required]
  });

  constructor() {
    effect(() => {
      const persona = this.context.persona();
      const legajo = this.context.legajo();
      
      if (persona) {
        this.cargarDatos(persona.perId, persona.docId);
        // Si tiene legajo usamos su facultad
        if (legajo && legajo.facID) {
          this.cambioForm.patchValue({ facID: legajo.facID });
        }
      } else {
        this.estadoActual.set(null);
        this.historico.set([]);
      }
    });
  }

  ngOnInit() {
    this.facultadService.getAll().subscribe(data => this.facultades.set(data));
    this.estAlumnoService.getAll().subscribe(data => this.estadosCatalogo.set(data));
  }

  getNombreEstado(id?: number): string {
    if (!id) return 'N/A';
    const estado = this.estadosCatalogo().find(e => e.estId === id);
    return estado ? estado.nombre : id.toString();
  }

  cargarDatos(perID: number, docID: number) {
    this.estadoService.getActualByPersona(perID, docID).subscribe({
      next: (estados) => {
        if (estados && estados.length > 0) {
          this.estadoActual.set(estados[0]);
          this.cambioForm.patchValue({ facID: estados[0].facID });
        } else {
          this.estadoActual.set(null);
        }
      },
      error: () => this.estadoActual.set(null)
    });

    this.estadoService.getHistoricoByPersona(perID, docID).subscribe({
      next: (hist) => this.historico.set(hist),
      error: () => this.historico.set([])
    });
  }

  guardarCambio() {
    const persona = this.context.persona();

    if (this.cambioForm.valid && persona) {
      const formValue = this.cambioForm.getRawValue();
      const nuevoEstado: EstadoAlumno = {
        perID: persona.perId,
        docID: persona.docId,
        facID: Number(formValue.facID),
        estID: Number(formValue.estID),
        fecha: formValue.fecha as string
      };

      if(confirm('¿Seguro que desea registrar el nuevo estado? Esto actualizará también el historial.')) {
        this.estadoService.cambiarEstado(nuevoEstado).subscribe({
          next: () => {
            alert('Estado cambiado exitosamente.');
            this.cargarDatos(persona.perId, persona.docId);
            this.cambioForm.patchValue({ estID: null as any, fecha: new Date().toISOString().split('T')[0] as any });
          },
          error: (err) => {
             console.error(err);
             alert('Error cambiando el estado.');
          }
        });
      }
    }
  }
}
