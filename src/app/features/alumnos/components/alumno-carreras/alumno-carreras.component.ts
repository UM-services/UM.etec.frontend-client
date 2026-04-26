import { Component, inject, signal, computed, OnInit, OnDestroy, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';

import { AluLegService } from '../../services/aluleg.service';
import { AluCarreraService } from '../../services/alucarrera.service';
import { PlanService } from '../../../../core/services/plan.service';
import { CarreraService } from '../../../../core/services/carrera.service';
import { AlumnoContextService } from '../../services/alumno-context.service';

import { AluLeg } from '../../models/aluleg.model';
import { AluCarrera } from '../../models/alucarrera.model';
import { Plan } from '../../../../shared/models/plan.model';
import { Carrera } from '../../../../shared/models/carrera.model';

@Component({
  selector: 'app-alumno-carreras',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div *ngIf="context.legajo()" class="space-y-6">
      
      <!-- Carrera Principal (Solo Lectura) -->
      <div class="bg-indigo-50 rounded-lg shadow-sm border border-indigo-100 overflow-hidden">
        <div class="px-6 py-4 flex flex-wrap gap-4 items-center justify-between">
          <div class="flex flex-col">
            <span class="text-xs text-indigo-500 uppercase font-semibold">Plan Principal</span>
            <span class="text-indigo-900 font-medium">{{ getNombrePlan(context.legajo()?.plaID) }}</span>
          </div>
          <div class="flex flex-col flex-1 min-w-[200px] border-l border-indigo-200 pl-4">
            <span class="text-xs text-indigo-500 uppercase font-semibold">Carrera Principal</span>
            <span class="text-indigo-900 font-medium">{{ getNombreCarrera(context.legajo()?.plaID, context.legajo()?.carID) }}</span>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Agregar Nueva Carrera -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden lg:col-span-1">
          <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 class="text-lg font-medium text-gray-900">Agregar Carrera</h2>
          </div>
          <div class="p-6">
            <form [formGroup]="nuevaCarreraForm" (ngSubmit)="agregarCarrera()">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Plan</label>
                  <select formControlName="plaID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border">
                    <option [ngValue]="null">Seleccione Plan...</option>
                    <option *ngFor="let pla of planesFiltrados()" [value]="pla.plaId">{{ pla.nombre }}</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Carrera <span *ngIf="carrerasFiltradas().length === 0" class="text-xs text-red-500 ml-2">(Seleccione Plan)</span></label>
                  <select formControlName="carID" class="w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border" [ngClass]="{'bg-gray-50': !nuevaCarreraForm.get('plaID')?.value}">
                    <option [ngValue]="null">Seleccione Carrera...</option>
                    <option *ngFor="let car of carrerasFiltradas()" [value]="car.carreraId">{{ car.nombre }}</option>
                  </select>
                </div>
                <div class="pt-2">
                  <button type="submit" [disabled]="nuevaCarreraForm.invalid" class="w-full px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:bg-emerald-400 flex justify-center items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    Agregar
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <!-- Tabla de Carreras Secundarias -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden lg:col-span-2 flex flex-col">
          <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 class="text-lg font-medium text-gray-900">Otras Carreras Inscriptas</h2>
          </div>
          <div class="flex-1 overflow-x-auto">
            <table class="min-w-full divide-y divide-gray-200">
                <thead class="bg-gray-50">
                  <tr>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plan</th>
                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Carrera</th>
                    <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-200">
                  <tr *ngFor="let c of otrasCarreras()">
                    <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ getNombrePlan(c.plaID) }}</td>
                    <td class="px-6 py-4 text-sm text-gray-900">{{ getNombreCarrera(c.plaID, c.carID) }}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button (click)="eliminarCarrera(c)" class="text-red-600 hover:text-red-900 flex items-center justify-end w-full gap-1">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                  <tr *ngIf="otrasCarreras().length === 0">
                    <td colspan="3" class="px-6 py-8 text-center text-sm text-gray-500">El alumno no tiene carreras adicionales inscriptas.</td>
                  </tr>
                </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `
})
export class AlumnoCarrerasComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private aluCarreraService = inject(AluCarreraService);
  private planService = inject(PlanService);
  private carreraService = inject(CarreraService);
  context = inject(AlumnoContextService);

  planes = signal<Plan[]>([]);
  carreras = signal<Carrera[]>([]);

  todasCarreras = signal<AluCarrera[]>([]);

  // Filtramos la carrera principal del listado como hacía VB6
  otrasCarreras = computed(() => {
    const legajo = this.context.legajo();
    const carreras = this.todasCarreras();
    if (!legajo) return [];
    return carreras.filter(c => !(c.plaID === legajo.plaID && c.carID === legajo.carID));
  });

  // Filtramos los planes por la facultad del legajo actual
  planesFiltrados = computed(() => {
    const legajo = this.context.legajo();
    if (!legajo) return [];
    return this.planes().filter(p => p.facId === legajo.facID);
  });

  nuevaCarreraForm = this.fb.group({
    plaID: [null as number | null, Validators.required],
    carID: [null as number | null, Validators.required]
  });

  selectedPlaId = signal<number | null>(null);

  // Filtramos las carreras en base a la facultad del legajo y el plan seleccionado
  carrerasFiltradas = computed(() => {
    const legajo = this.context.legajo();
    const pId = this.selectedPlaId();
    if (!legajo || !pId) return [];
    return this.carreras().filter(c => c.facId === legajo.facID && c.plaId === pId);
  });

  private subs = new Subscription();

  constructor() {
    effect(() => {
      const legajo = this.context.legajo();
      if (legajo) {
        this.cargarCarreras(legajo.facID, legajo.perID, legajo.docID);
      } else {
        this.todasCarreras.set([]);
      }
    });
  }

  ngOnInit() {
    this.planService.getAll().subscribe(data => this.planes.set(data));
    this.carreraService.getAll().subscribe(data => this.carreras.set(data));

    // Cascading dropdown logic
    this.subs.add(
      this.nuevaCarreraForm.get('plaID')?.valueChanges.subscribe(plaId => {
        this.selectedPlaId.set(plaId ? Number(plaId) : null);
        this.nuevaCarreraForm.get('carID')?.setValue(null);
      })
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  getNombrePlan(plaID?: number): string {
    if (!plaID) return 'N/A';
    const plan = this.planes().find(p => p.plaId === plaID);
    return plan ? plan.nombre : plaID.toString();
  }

  getNombreCarrera(plaID?: number, carID?: number): string {
    if (!plaID || !carID) return 'N/A';
    const carrera = this.carreras().find(c => c.plaId === plaID && c.carreraId === carID);
    return carrera ? carrera.nombre : carID.toString();
  }

  cargarCarreras(facID: number, perID: number, docID: number) {
    this.aluCarreraService.getCarrerasPorAlumno(facID, perID, docID).subscribe({
      next: (carreras) => this.todasCarreras.set(carreras),
      error: () => this.todasCarreras.set([])
    });
  }

  agregarCarrera() {
    const legajo = this.context.legajo();
    const formValue = this.nuevaCarreraForm.value;

    if (this.nuevaCarreraForm.valid && legajo && formValue.plaID && formValue.carID) {
      const nuevaCarrera: AluCarrera = {
        facID: legajo.facID,
        perID: legajo.perID,
        docID: legajo.docID,
        plaID: Number(formValue.plaID),
        carID: Number(formValue.carID)
      };

      this.aluCarreraService.agregarCarrera(nuevaCarrera).subscribe({
        next: () => {
          alert('Carrera agregada exitosamente.');
          this.nuevaCarreraForm.reset();
          this.cargarCarreras(legajo.facID, legajo.perID, legajo.docID);
        },
        error: (err) => {
          console.error(err);
          alert('Error agregando la carrera. Es posible que ya exista.');
        }
      });
    }
  }

  eliminarCarrera(carrera: AluCarrera) {
    if(confirm(`¿Seguro que desea eliminar la carrera ${this.getNombreCarrera(carrera.plaID, carrera.carID)}?`)) {
      this.aluCarreraService.eliminarCarrera(carrera.facID, carrera.perID, carrera.docID, carrera.plaID, carrera.carID).subscribe({
        next: () => {
          alert('Carrera eliminada exitosamente.');
          this.cargarCarreras(carrera.facID, carrera.perID, carrera.docID);
        },
        error: (err) => {
          console.error(err);
          alert('Error eliminando la carrera.');
        }
      });
    }
  }
}
