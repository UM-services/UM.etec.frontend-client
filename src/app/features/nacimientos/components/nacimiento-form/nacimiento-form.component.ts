import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NacimientoService } from '../../../../core/services/nacimiento.service';
import { PersonaService } from '../../../../core/services/persona.service';
import { ProvinciaService } from '../../../../core/services/provincia.service';
import { LocalidadService } from '../../../../core/services/localidad.service';
import { NacionService } from '../../../../core/services/nacion.service';
import { Nacimiento } from '../../../../shared/models/nacimiento.model';
import { Persona } from '../../../../shared/models/persona.model';
import { Provincia } from '../../../../shared/models/provincia.model';
import { Localidad } from '../../../../shared/models/localidad.model';
import { Nacion } from '../../../../shared/models/nacion.model';

@Component({
  selector: 'app-nacimiento-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="max-w-4xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden">
        
        <div class="bg-indigo-600 px-8 py-10 text-white relative overflow-hidden">
           <div class="relative z-10 flex justify-between items-center">
             <div>
               <h2 class="text-3xl font-bold">{{ isEditMode ? 'Editar Datos de Nacimiento' : 'Registrar Nacimiento' }}</h2>
               <p class="text-indigo-100 mt-2 opacity-90" *ngIf="alumno">
                 Alumno: <strong>{{alumno.apellido}}, {{alumno.nombre}}</strong>
               </p>
             </div>
             <button type="button" [routerLink]="['/personas', editDocId, editPerId, 'edit']" class="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded-xl transition-colors backdrop-blur-sm">
               Volver a Persona
             </button>
           </div>
           <div class="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>

        <div class="p-8 space-y-8">
          
          <!-- Seccion 1: Fecha y Lugar -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">01</span>
              Fecha y Lugar
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pl-11">
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Fecha de Nacimiento</label>
                <input type="date" formControlName="fecha" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Lugar (Detalle)</label>
                <input type="text" formControlName="lugar" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Ej: Hospital Lagomaggiore">
              </div>
            </div>
          </div>

          <hr class="border-gray-50">

          <!-- Seccion 2: Ubicacion Geografica -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">02</span>
              Ubicación Geográfica y Nacionalidad
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pl-11">
              
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Nacionalidad</label>
                <select formControlName="nacId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Seleccione Nacionalidad</option>
                  <option *ngFor="let n of naciones" [ngValue]="n.nacId">{{n.nombre}}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Provincia</label>
                <select formControlName="prvId" (change)="onProvinciaChange()" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Seleccione Provincia</option>
                  <option *ngFor="let p of provincias" [ngValue]="p.prvId">{{p.nombre}}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Localidad</label>
                <select formControlName="locId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none" [attr.disabled]="!form.get('prvId')?.value ? true : null">
                  <option [ngValue]="null">Seleccione Localidad</option>
                  <option *ngFor="let l of localidadesFiltradas" [ngValue]="l.locId">{{l.nombre}}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">ID Facultad</label>
                <input type="number" formControlName="facId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>

            </div>
          </div>

          <!-- Footer Actions -->
          <div class="flex items-center justify-end gap-4 pt-8 border-t border-gray-50 mt-10">
            <button type="button" [routerLink]="['/personas', editDocId, editPerId, 'edit']" class="px-6 py-3 text-gray-400 font-bold hover:text-gray-600 transition-colors">
              Cancelar
            </button>
            <button type="submit" [disabled]="form.invalid" class="px-10 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
              {{ isEditMode ? 'Guardar Cambios' : 'Registrar Nacimiento' }}
            </button>
          </div>
        </div>
      </form>
    </div>
  `
})
export class NacimientoFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private nacimientoService = inject(NacimientoService);
  private personaService = inject(PersonaService);
  private provinciaService = inject(ProvinciaService);
  private localidadService = inject(LocalidadService);
  private nacionService = inject(NacionService);

  form!: FormGroup;
  isEditMode = false;
  editDocId!: number;
  editPerId!: number;
  alumno?: Persona;

  provincias: Provincia[] = [];
  localidades: Localidad[] = [];
  localidadesFiltradas: Localidad[] = [];
  naciones: Nacion[] = [];

  ngOnInit(): void {
    this.form = this.fb.group({
      perId: [null, Validators.required],
      docId: [null, Validators.required],
      fecha: ['', Validators.required],
      lugar: ['', Validators.required],
      facId: [1],
      prvId: [null, Validators.required],
      locId: [null, Validators.required],
      nacId: [null, Validators.required],
      nciId: [null]
    });

    this.provinciaService.getAll().subscribe(data => this.provincias = data);
    this.localidadService.getAll().subscribe(data => this.localidades = data);
    this.nacionService.getAll().subscribe(data => this.naciones = data);

    this.route.params.subscribe(params => {
      if (params['docId'] && params['perId']) {
        this.editDocId = +params['docId'];
        this.editPerId = +params['perId'];
        this.loadAlumno();
        
        this.nacimientoService.getById(this.editPerId, this.editDocId).subscribe({
          next: (data) => {
            this.isEditMode = true;
            this.form.patchValue(data);
            this.filterLocalidades(data.prvId);
          },
          error: () => {
            this.isEditMode = false;
            this.form.patchValue({ perId: this.editPerId, docId: this.editDocId });
          }
        });
      }
    });
  }

  loadAlumno(): void {
    this.personaService.getById(this.editDocId, this.editPerId).subscribe(data => this.alumno = data);
  }

  onProvinciaChange(): void {
    const provIdValue = this.form.get('prvId')?.value;
    const provId = provIdValue ? Number(provIdValue) : undefined;
    this.form.get('locId')?.setValue(null);
    this.filterLocalidades(provId);
  }

  private filterLocalidades(provId?: number): void {
    if (!provId) {
      this.localidadesFiltradas = [];
      return;
    }
    this.localidadesFiltradas = this.localidades.filter(l => l.prvId === provId);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const data: Nacimiento = this.form.getRawValue();
    
    const sub = this.isEditMode 
      ? this.nacimientoService.update(this.editPerId, this.editDocId, data)
      : this.nacimientoService.create(data);
    
    sub.subscribe({
      next: () => this.router.navigate(['/personas', this.editDocId, this.editPerId, 'edit']),
      error: (err) => alert('Error al guardar los datos de nacimiento.')
    });
  }
}
