import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PersonaService } from '../../../../core/services/persona.service';
import { ProfesionService } from '../../../../core/services/profesion.service';
import { DocumentoService } from '../../../../core/services/documento.service';
import { Persona } from '../../../../shared/models/persona.model';
import { Profesion } from '../../../../shared/models/profesion.model';
import { Documento } from '../../../../shared/models/documento.model';

@Component({
  selector: 'app-persona-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="max-w-4xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden">
        
        <!-- Header -->
        <div class="bg-indigo-600 px-8 py-10 text-white relative overflow-hidden">
           <div class="relative z-10">
             <h2 class="text-3xl font-bold">{{ isEditMode ? 'Editar Alumno' : 'Nuevo Alumno' }}</h2>
             <p class="text-indigo-100 mt-2 opacity-90">Completa los campos para {{ isEditMode ? 'actualizar' : 'registrar' }} la información en el sistema.</p>
           </div>
           <!-- Abstract background pattern -->
           <div class="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>

        <div class="p-8 space-y-8">
          
          <!-- Seccion 1: Identificacion -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">01</span>
              Documentación de Identidad
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pl-11">
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Tipo de Documento</label>
                <select formControlName="docId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none" [attr.disabled]="isEditMode ? true : null">
                  <option [ngValue]="null">Seleccione tipo</option>
                  <option *ngFor="let doc of documentos" [value]="doc.docId">{{doc.nombre}}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Número (perID)</label>
                <input type="number" formControlName="perId" [readonly]="isEditMode" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Sin puntos ni espacios">
              </div>
            </div>
          </div>

          <hr class="border-gray-50">

          <!-- Seccion 2: Datos Personales -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">02</span>
              Información Personal
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pl-11">
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Apellido</label>
                <input type="text" formControlName="apellido" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Nombre</label>
                <input type="text" formControlName="nombre" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Sexo</label>
                <div class="flex gap-4 p-1 bg-gray-50 rounded-xl ring-1 ring-gray-200">
                   <button type="button" (click)="form.get('sexo')?.setValue('M')" [class]="form.get('sexo')?.value === 'M' ? 'flex-1 py-2 rounded-lg bg-white shadow-sm text-blue-600 font-bold' : 'flex-1 py-2 text-gray-400 font-medium'">Masculino</button>
                   <button type="button" (click)="form.get('sexo')?.setValue('F')" [class]="form.get('sexo')?.value === 'F' ? 'flex-1 py-2 rounded-lg bg-white shadow-sm text-pink-600 font-bold' : 'flex-1 py-2 text-gray-400 font-medium'">Femenino</button>
                </div>
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Profesión</label>
                <select formControlName="proId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Selecciona una profesión</option>
                  <option *ngFor="let pro of profesiones" [value]="pro.proId">{{pro.carrera}} - {{pro.titulo}}</option>
                </select>
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Máscara / Observaciones</label>
                <input type="text" formControlName="mascara" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
            </div>
          </div>

          <hr class="border-gray-50" *ngIf="isEditMode">

          <!-- Seccion 3: Domicilio y Contacto (Solo visible en modo edicion) -->
          <div *ngIf="isEditMode">
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">03</span>
              Domicilio y Contacto
            </h3>
            <div class="pl-11">
              <div class="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 class="font-bold text-gray-700">Gestión de Domicilio</h4>
                  <p class="text-sm text-gray-500 mt-1">Haga clic aquí para actualizar la dirección, provincia, localidad, teléfonos y correos electrónicos asociados a este alumno.</p>
                </div>
                <a [routerLink]="['/personas', editDocId, editPerId, 'domicilio', 'edit']" class="whitespace-nowrap px-6 py-2.5 bg-white border border-indigo-200 text-indigo-700 font-bold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm">
                  Actualizar Domicilio
                </a>
              </div>
            </div>
          </div>

          <hr class="border-gray-50" *ngIf="isEditMode">

          <!-- Seccion 4: Grupo Familiar (Solo visible en modo edicion) -->
          <div *ngIf="isEditMode">
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">04</span>
              Grupo Familiar
            </h3>
            <div class="pl-11">
              <div class="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 class="font-bold text-gray-700">Gestión de Familiares</h4>
                  <p class="text-sm text-gray-500 mt-1">Haga clic aquí para vincular padres, tutores o cualquier otro parentesco, o ver la lista existente de familiares de este alumno.</p>
                </div>
                <a [routerLink]="['/personas', editDocId, editPerId, 'familia', 'edit']" class="whitespace-nowrap px-6 py-2.5 bg-white border border-indigo-200 text-indigo-700 font-bold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm">
                  Administrar Grupo Familiar
                </a>
              </div>
            </div>
          </div>

          <hr class="border-gray-50" *ngIf="isEditMode">

          <!-- Seccion 5: Nacimiento (Solo visible en modo edicion) -->
          <div *ngIf="isEditMode">
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">05</span>
              Datos de Nacimiento
            </h3>
            <div class="pl-11">
              <div class="bg-gray-50 border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h4 class="font-bold text-gray-700">Origen y Fecha</h4>
                  <p class="text-sm text-gray-500 mt-1">Configure la fecha de nacimiento, el lugar, la provincia, localidad y nacionalidad del alumno.</p>
                </div>
                <a [routerLink]="['/personas', editDocId, editPerId, 'nacimiento', 'edit']" class="whitespace-nowrap px-6 py-2.5 bg-white border border-indigo-200 text-indigo-700 font-bold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm">
                  Actualizar Nacimiento
                </a>
              </div>
            </div>
          </div>

          <!-- Footer Actions -->
          <div class="flex items-center justify-end gap-4 pt-8 border-t border-gray-50 mt-10">
            <button type="button" routerLink="/personas" class="px-6 py-3 text-gray-400 font-bold hover:text-gray-600 transition-colors">
              Cancelar
            </button>
            <button type="submit" [disabled]="form.invalid" class="px-10 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
              {{ isEditMode ? 'Guardar Cambios' : 'Registrar Alumno' }}
            </button>
          </div>
        </div>
      </form>
    </div>
  `
})
export class PersonaFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private personaService = inject(PersonaService);
  private profesionService = inject(ProfesionService);
  private documentoService = inject(DocumentoService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form!: FormGroup;
  isEditMode = false;
  profesiones: Profesion[] = [];
  documentos: Documento[] = [];
  editDocId?: number;
  editPerId?: number;

  ngOnInit(): void {
    this.form = this.fb.group({
      docId: [null, [Validators.required]],
      perId: [null, [Validators.required]],
      apellido: ['', [Validators.required]],
      nombre: ['', [Validators.required]],
      sexo: ['M', [Validators.required]],
      proId: [null],
      mascara: ['']
    });

    this.profesionService.getAll().subscribe(data => this.profesiones = data);
    this.documentoService.getAll().subscribe(data => this.documentos = data);

    this.route.params.subscribe(params => {
      if (params['docId'] && params['perId']) {
        this.isEditMode = true;
        this.editDocId = +params['docId'];
        this.editPerId = +params['perId'];
        this.personaService.getById(this.editDocId, this.editPerId).subscribe(data => this.form.patchValue(data));
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const data: Persona = this.form.getRawValue();
    const sub = this.isEditMode 
      ? this.personaService.update(this.editDocId!, this.editPerId!, data)
      : this.personaService.create(data);
    
    sub.subscribe({
      next: () => this.router.navigate(['/personas']),
      error: (err) => alert('Error al guardar los datos. Verifique la consola.')
    });
  }
}
