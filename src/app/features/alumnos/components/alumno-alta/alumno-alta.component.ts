import { Component, inject, signal, computed, OnInit, OnDestroy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AluLegService } from '../../services/aluleg.service';
import { AlumnoContextService } from '../../services/alumno-context.service';
import { AluLeg } from '../../models/aluleg.model';

import { DocumentoService } from '../../../../core/services/documento.service';
import { FacultadService } from '../../../../core/services/facultad.service';
import { GeograficaService } from '../../../../core/services/geografica.service';
import { LectivoService } from '../../../../core/services/lectivo.service';
import { PlanService } from '../../../../core/services/plan.service';
import { CarreraService } from '../../../../core/services/carrera.service';

import { Documento } from '../../../../shared/models/documento.model';
import { Facultad } from '../../../../shared/models/facultad.model';
import { Geografica } from '../../../../shared/models/geografica.model';
import { Lectivo } from '../../../../shared/models/lectivo.model';
import { Plan } from '../../../../shared/models/plan.model';
import { Carrera } from '../../../../shared/models/carrera.model';

@Component({
  selector: 'app-alumno-alta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <!-- Actions Panel (Visible if Alumno Exists) -->
    <div *ngIf="context.legajo()" class="bg-indigo-50 rounded-lg shadow-sm border border-indigo-100 overflow-hidden mb-6">
       <div class="px-6 py-4 flex flex-wrap gap-3 items-center justify-between">
          <div class="text-indigo-900 font-medium">Acciones del Alumno (Legajo Existente)</div>
          <div class="flex flex-wrap gap-2">
            <button (click)="toIntercambio()" class="px-3 py-1.5 text-sm bg-amber-100 text-amber-700 hover:bg-amber-200 border border-amber-200 rounded-md shadow-sm transition-colors">
              Marcar Intercambio
            </button>
            <button (click)="resetClave()" class="px-3 py-1.5 text-sm bg-red-100 text-red-700 hover:bg-red-200 border border-red-200 rounded-md shadow-sm transition-colors">
              Reset Clave
            </button>
            <button (click)="changeCarrera()" class="px-3 py-1.5 text-sm bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border border-emerald-200 rounded-md shadow-sm transition-colors" [disabled]="!altaForm.get('plaID')?.value || !altaForm.get('carID')?.value">
              Cambiar Carrera
            </button>
          </div>
       </div>
    </div>

    <div *ngIf="context.persona()" class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h2 class="text-lg font-medium text-gray-900">{{ context.legajo() ? 'Datos del Legajo' : 'Alta de Nuevo Alumno' }}</h2>
      </div>
      
      <div class="p-6">
        <form [formGroup]="altaForm" (ngSubmit)="onSubmit()" class="space-y-6">
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Persona ID (iddocumento) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nro. Documento (perID)</label>
              <input type="number" formControlName="perID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" [ngClass]="{'bg-gray-50': altaForm.get('perID')?.disabled}">
            </div>

            <!-- Doc ID (idtipodoc) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tipo Doc</label>
              <select formControlName="docID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" [ngClass]="{'bg-gray-50': altaForm.get('docID')?.disabled}">
                <option [ngValue]="null">Seleccione...</option>
                <option *ngFor="let doc of documentos()" [value]="doc.docId">{{ doc.nombre }}</option>
              </select>
            </div>

            <!-- Facultad ID -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Facultad</label>
              <select formControlName="facID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                <option [ngValue]="null">Seleccione...</option>
                <option *ngFor="let fac of facultades()" [value]="fac.facId">{{ fac.nombre }}</option>
              </select>
            </div>

            <!-- Geo ID -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Unidad Geográfica</label>
              <select formControlName="geoID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                <option [ngValue]="null">Seleccione...</option>
                <option *ngFor="let geo of geograficas()" [value]="geo.geoId">{{ geo.nombre }}</option>
              </select>
            </div>

            <!-- Fecha Alta -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Fecha Alta</label>
              <input type="date" formControlName="fecha" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
            </div>

            <!-- Ciclo Lectivo -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Ciclo Lectivo</label>
              <select formControlName="lecID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                <option [ngValue]="null">Seleccione...</option>
                <option *ngFor="let lec of lectivos()" [value]="lec.lecId">{{ lec.nombre }}</option>
              </select>
            </div>
            
            <!-- Plan -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Plan</label>
              <select formControlName="plaID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                <option [ngValue]="null">Seleccione...</option>
                <option *ngFor="let pla of planesFiltrados()" [value]="pla.plaId">{{ pla.nombre }}</option>
              </select>
            </div>

            <!-- Carrera (Dependiente del Plan) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Carrera <span *ngIf="carrerasFiltradas().length === 0" class="text-xs text-red-500 ml-2">(Seleccione Facultad y Plan)</span></label>
              <select formControlName="carID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" [ngClass]="{'bg-gray-50': !altaForm.get('plaID')?.value}">
                <option [ngValue]="null">Seleccione...</option>
                <option *ngFor="let car of carrerasFiltradas()" [value]="car.carreraId">{{ car.nombre }}</option>
              </select>
            </div>

          </div>

          <div class="flex justify-end space-x-3 pt-4 border-t border-gray-200">
            <button *ngIf="!context.legajo()" type="submit" [disabled]="altaForm.invalid" class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400">
              Dar de Alta
            </button>
            <button *ngIf="context.legajo()" type="button" (click)="guardarCambios()" [disabled]="altaForm.invalid" class="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400">
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  `
})
export class AlumnoAltaComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private aluLegService = inject(AluLegService);
  context = inject(AlumnoContextService);
  
  // Catalog Services
  private documentoService = inject(DocumentoService);
  private facultadService = inject(FacultadService);
  private geograficaService = inject(GeograficaService);
  private lectivoService = inject(LectivoService);
  private planService = inject(PlanService);
  private carreraService = inject(CarreraService);

  // Catalog Signals
  documentos = signal<Documento[]>([]);
  facultades = signal<Facultad[]>([]);
  geograficas = signal<Geografica[]>([]);
  lectivos = signal<Lectivo[]>([]);
  planes = signal<Plan[]>([]);
  carreras = signal<Carrera[]>([]);

  // Selected values for cascading
  selectedFacId = signal<number | null>(null);
  selectedPlaId = signal<number | null>(null);

  // Cascading filters
  planesFiltrados = computed(() => {
    const fId = this.selectedFacId();
    if (!fId) return this.planes();
    return this.planes().filter(p => p.facId === fId);
  });

  carrerasFiltradas = computed(() => {
    const fId = this.selectedFacId();
    const pId = this.selectedPlaId();
    if (!fId || !pId) return [];
    return this.carreras().filter(c => c.facId === fId && c.plaId === pId);
  });

  altaForm = this.fb.group({
    perID: [{ value: null as number | null, disabled: false }, Validators.required],
    docID: [{ value: null as number | null, disabled: false }, Validators.required],
    facID: [null as number | null, Validators.required],
    geoID: [null as number | null, Validators.required],
    fecha: [new Date().toISOString().split('T')[0], Validators.required],
    lecID: [null as number | null, Validators.required],
    carID: [null as number | null, Validators.required],
    plaID: [null as number | null, Validators.required]
  });

  private subs = new Subscription();

  constructor() {
    effect(() => {
      const persona = this.context.persona();
      const legajo = this.context.legajo();

      if (persona) {
        if (legajo) {
          // Set values one by one to respect cascading logic
          this.altaForm.patchValue({
            perID: legajo.perID,
            docID: legajo.docID,
            facID: legajo.facID,
            geoID: legajo.geoID,
            fecha: legajo.fecha ? legajo.fecha : new Date().toISOString().split('T')[0],
            lecID: legajo.lecID
          });
          // These will trigger valueChanges sequentially
          if (legajo.plaID) {
             this.altaForm.get('plaID')?.setValue(legajo.plaID);
             if (legajo.carID) {
               setTimeout(() => this.altaForm.get('carID')?.setValue(legajo.carID as any), 0);
             }
          }
          this.altaForm.get('perID')?.disable();
          this.altaForm.get('docID')?.disable();
        } else {
          this.altaForm.reset();
          this.altaForm.patchValue({ perID: persona.perId, docID: persona.docId });
          this.altaForm.get('perID')?.disable(); 
          this.altaForm.get('docID')?.disable(); 
        }
      } else {
        this.altaForm.reset();
      }
    });
  }

  ngOnInit() {
    this.documentoService.getAll().subscribe(data => this.documentos.set(data));
    this.facultadService.getAll().subscribe(data => this.facultades.set(data));
    this.geograficaService.getAll().subscribe(data => this.geograficas.set(data));
    this.lectivoService.getAll().subscribe(data => this.lectivos.set(data));
    this.planService.getAll().subscribe(data => this.planes.set(data));
    this.carreraService.getAll().subscribe(data => this.carreras.set(data));

    // Watch for FacID changes to cascade
    this.subs.add(
      this.altaForm.get('facID')?.valueChanges.subscribe(facId => {
        this.selectedFacId.set(facId ? Number(facId) : null);
        if (facId) {
          const currentPlan = this.altaForm.get('plaID')?.value;
          if (currentPlan && !this.planesFiltrados().find(p => p.plaId === Number(currentPlan))) {
            this.altaForm.get('plaID')?.setValue(null);
          }
        } else {
           this.altaForm.get('plaID')?.setValue(null);
        }
      })
    );

    // Watch for PlaID changes to cascade Carreras
    this.subs.add(
      this.altaForm.get('plaID')?.valueChanges.subscribe(plaId => {
        this.selectedPlaId.set(plaId ? Number(plaId) : null);
        this.altaForm.get('carID')?.setValue(null);
      })
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  onSubmit() {
    if (this.altaForm.valid && !this.context.legajo()) {
      const formValue = this.altaForm.getRawValue();
      const newAluLeg: AluLeg = this.buildAluLegFromForm(formValue);

      this.aluLegService.create(newAluLeg).subscribe({
        next: (created) => {
          this.context.updateLegajo(created);
          alert('Alumno dado de alta exitosamente');
        },
        error: (err) => {
          console.error(err);
          alert('Error al dar de alta al alumno');
        }
      });
    }
  }

  guardarCambios() {
    const current = this.context.legajo();
    if (this.altaForm.valid && current) {
      const formValue = this.altaForm.getRawValue();
      const updateData: AluLeg = this.buildAluLegFromForm(formValue);

      this.aluLegService.update(current.perID, current.docID, current.facID, current.geoID, updateData).subscribe({
        next: (updated) => {
          this.context.updateLegajo(updated);
          alert('Datos guardados exitosamente');
        },
        error: (err) => {
          console.error(err);
          alert('Error actualizando legajo');
        }
      });
    }
  }

  changeCarrera() {
    const current = this.context.legajo();
    const plaID = this.altaForm.get('plaID')?.value;
    const carID = this.altaForm.get('carID')?.value;

    if (current && plaID && carID) {
      if(confirm('¿Confirma que desea Cambiar la Carrera del alumno?')) {
        this.aluLegService.changeCarrera(current.perID, current.docID, current.facID, current.geoID, Number(plaID), Number(carID)).subscribe({
          next: () => alert('Carrera cambiada con éxito.'),
          error: () => alert('Error cambiando la carrera.')
        });
      }
    } else {
      alert('Debe seleccionar Plan y Carrera en el formulario primero.');
    }
  }

  toIntercambio() {
    const current = this.context.legajo();
    if (current) {
      if(confirm('Eliminará Número de LEGAJO - ¿Está SEGURO?')) {
        this.aluLegService.toIntercambio(current.perID, current.docID, current.facID, current.geoID).subscribe({
          next: () => alert('Alumno marcado como intercambio exitosamente.'),
          error: () => alert('Error al marcar intercambio.')
        });
      }
    }
  }

  resetClave() {
    const current = this.context.legajo();
    if (current) {
      if(confirm('¿Desea resetear la clave del alumno?')) {
        this.aluLegService.resetClave(current.perID, current.docID, current.facID, current.geoID).subscribe({
          next: () => alert('AVISO: La nueva CLAVE es 1234 ...'),
          error: () => alert('Error al resetear la clave.')
        });
      }
    }
  }

  private buildAluLegFromForm(formValue: any): AluLeg {
    return {
      perID: Number(formValue.perID),
      docID: Number(formValue.docID),
      facID: Number(formValue.facID),
      geoID: Number(formValue.geoID),
      fecha: formValue.fecha || undefined,
      lecID: formValue.lecID ? Number(formValue.lecID) : undefined,
      carID: formValue.carID ? Number(formValue.carID) : undefined,
      plaID: formValue.plaID ? Number(formValue.plaID) : undefined,
    };
  }
}
