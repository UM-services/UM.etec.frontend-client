import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DomicilioService } from '../../../../core/services/domicilio.service';
import { ProvinciaService } from '../../../../core/services/provincia.service';
import { LocalidadService } from '../../../../core/services/localidad.service';
import { DocumentoService } from '../../../../core/services/documento.service';
import { FacultadService } from '../../../../core/services/facultad.service';
import { Domicilio } from '../../../../shared/models/domicilio.model';
import { Provincia } from '../../../../shared/models/provincia.model';
import { Localidad } from '../../../../shared/models/localidad.model';
import { Documento } from '../../../../shared/models/documento.model';
import { Facultad } from '../../../../shared/models/facultad.model';

@Component({
  selector: 'app-domicilio-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="max-w-4xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden">
        
        <div class="bg-indigo-600 px-8 py-10 text-white relative overflow-hidden">
           <div class="relative z-10">
             <h2 class="text-3xl font-bold">{{ isEditMode ? 'Editar Domicilio' : 'Nuevo Domicilio' }}</h2>
             <p class="text-indigo-100 mt-2 opacity-90">Actualiza los datos de contacto y residencia.</p>
           </div>
           <div class="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>

        <div class="p-8 space-y-8">
          
          <!-- Seccion Identificacion -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">01</span>
              Vinculación
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pl-11">
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Tipo Doc (Persona)</label>
                <select formControlName="docId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none" [attr.disabled]="true">
                  <option [ngValue]="null">Cargando...</option>
                  <option *ngFor="let doc of documentos" [value]="doc.docId">{{doc.nombre}}</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Documento (Persona)</label>
                <input type="number" formControlName="perId" [readonly]="true" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Facultad</label>
                <select formControlName="facultadId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none" [attr.disabled]="true">
                  <option [ngValue]="null">Cargando...</option>
                  <option *ngFor="let fac of facultades" [value]="fac.facId">{{fac.nombre}}</option>
                </select>
              </div>
            </div>
          </div>

          <hr class="border-gray-50">

          <!-- Seccion Ubicacion Geografica -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">02</span>
              Ubicación Geográfica
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pl-11">
              
              <div class="lg:col-span-2 space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Provincia</label>
                <select formControlName="provinciaId" (change)="onProvinciaChange()" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Seleccione Provincia</option>
                  <option *ngFor="let p of provincias" [ngValue]="p.prvId">{{p.nombre}}</option>
                </select>
              </div>

              <div class="lg:col-span-2 space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Localidad</label>
                <select formControlName="localidadId" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none" [attr.disabled]="!form.get('provinciaId')?.value ? true : null">
                  <option [ngValue]="null">Seleccione Localidad</option>
                  <option *ngFor="let l of localidadesFiltradas" [ngValue]="l.locId">{{l.nombre}}</option>
                </select>
              </div>

              <div class="lg:col-span-2 space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Calle</label>
                <input type="text" formControlName="calle" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Puerta</label>
                <input type="text" formControlName="puerta" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Código Postal</label>
                <input type="text" formControlName="codigoPostal" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Piso</label>
                <input type="text" formControlName="piso" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Dpto</label>
                <input type="text" formControlName="dpto" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
            </div>
          </div>

          <hr class="border-gray-50">

          <!-- Seccion Contacto -->
          <div>
            <h3 class="text-lg font-bold text-gray-800 flex items-center mb-6">
              <span class="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-3 text-sm">03</span>
              Información de Contacto
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 pl-11">
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Teléfono</label>
                <input type="text" formControlName="telefono" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Móvil</label>
                <input type="text" formControlName="movil" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Personal</label>
                <input type="email" formControlName="mailPersonal" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Email Institucional</label>
                <input type="email" formControlName="mailInstitucional" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Domicilio Laboral</label>
                <input type="text" formControlName="domicilioLaboral" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Observaciones</label>
                <input type="text" formControlName="observaciones" class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>
            </div>
          </div>

          <!-- Footer -->
          <div class="flex items-center justify-end gap-4 pt-8 border-t border-gray-50 mt-10">
            <button type="button" [routerLink]="['/personas', editDocId, editPerId, 'edit']" class="px-6 py-3 text-gray-400 font-bold hover:text-gray-600 transition-colors">
              Volver a Persona
            </button>
            <button type="submit" [disabled]="form.invalid" class="px-10 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold rounded-2xl shadow-lg shadow-indigo-200 transition-all active:scale-95">
              {{ isEditMode ? 'Guardar Cambios' : 'Registrar Domicilio' }}
            </button>
          </div>
        </div>
      </form>
    </div>
  `
})
export class DomicilioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private domicilioService = inject(DomicilioService);
  private provinciaService = inject(ProvinciaService);
  private localidadService = inject(LocalidadService);
  private documentoService = inject(DocumentoService);
  private facultadService = inject(FacultadService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form!: FormGroup;
  isEditMode = false;
  editDocId?: number;
  editPerId?: number;

  provincias: Provincia[] = [];
  localidades: Localidad[] = [];
  localidadesFiltradas: Localidad[] = [];
  documentos: Documento[] = [];
  facultades: Facultad[] = [];

  ngOnInit(): void {
    this.form = this.fb.group({
      docId: [null, [Validators.required]],
      perId: [null, [Validators.required]],
      facultadId: [1], // Usually defaulted to 1 as seen in VB6 standard logic
      calle: [''],
      puerta: [''],
      piso: [''],
      dpto: [''],
      telefono: [''],
      movil: [''],
      observaciones: [''],
      codigoPostal: [''],
      provinciaId: [null],
      localidadId: [null],
      mailPersonal: [''],
      mailInstitucional: [''],
      domicilioLaboral: [''],
      clave: [null]
    });

    // Cargar listas
    this.provinciaService.getAll().subscribe(data => this.provincias = data);
    this.localidadService.getAll().subscribe(data => this.localidades = data);
    this.documentoService.getAll().subscribe(data => this.documentos = data);
    this.facultadService.getAll().subscribe(data => this.facultades = data);

    this.route.params.subscribe(params => {
      if (params['docId'] && params['perId']) {
        this.editDocId = +params['docId'];
        this.editPerId = +params['perId'];
        
        this.domicilioService.getById(this.editDocId, this.editPerId).subscribe({
          next: (data) => {
            this.isEditMode = true;
            this.form.patchValue(data);
            this.filterLocalidades(data.provinciaId);
          },
          error: () => {
            this.isEditMode = false; 
            this.form.patchValue({ docId: this.editDocId, perId: this.editPerId });
          }
        });
      }
    });
  }

  onProvinciaChange(): void {
    const provIdValue = this.form.get('provinciaId')?.value;
    const provId = provIdValue ? Number(provIdValue) : undefined;
    this.form.get('localidadId')?.setValue(null);
    this.filterLocalidades(provId);
  }

  private filterLocalidades(provId?: number): void {
    if (!provId) {
      this.localidadesFiltradas = [];
      return;
    }
    this.localidadesFiltradas = this.localidades.filter(loc => loc.prvId === provId);
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const data: Domicilio = this.form.getRawValue();
    
    const sub = this.isEditMode 
      ? this.domicilioService.update(this.editDocId!, this.editPerId!, data)
      : this.domicilioService.create(data);
    
    sub.subscribe({
      next: () => this.router.navigate(['/personas', this.editDocId, this.editPerId, 'edit']),
      error: (err) => alert('Error al guardar. Verifique la consola.')
    });
  }
}
