import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FamiliaService } from '../../../../core/services/familia.service';
import { PersonaService } from '../../../../core/services/persona.service';
import { DocumentoService } from '../../../../core/services/documento.service';
import { ProfesionService } from '../../../../core/services/profesion.service';
import { ParentescoService } from '../../../../core/services/parentesco.service';
import { Familia } from '../../../../shared/models/familia.model';
import { Persona } from '../../../../shared/models/persona.model';
import { Documento } from '../../../../shared/models/documento.model';
import { Profesion } from '../../../../shared/models/profesion.model';
import { Parentesco } from '../../../../shared/models/parentesco.model';
import { forkJoin, of } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-familia-manager',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="max-w-6xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      
      <div class="bg-indigo-600 px-8 py-10 text-white relative overflow-hidden rounded-t-3xl shadow-lg">
         <div class="relative z-10 flex justify-between items-center">
           <div>
             <h2 class="text-3xl font-bold">Grupo Familiar</h2>
             <p class="text-indigo-100 mt-2 opacity-90" *ngIf="alumno">
               Administrando familiares de: <strong>{{alumno.apellido}}, {{alumno.nombre}}</strong>
             </p>
           </div>
           <a [routerLink]="['/personas', editDocId, editPerId, 'edit']" class="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-4 rounded-xl transition-colors backdrop-blur-sm">
             Volver al Alumno
           </a>
         </div>
         <div class="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
      </div>

      <div class="bg-white p-8 rounded-b-3xl shadow-xl shadow-indigo-100/50 border border-gray-100 mb-8">
        
        <h3 class="text-xl font-bold text-gray-800 mb-6 border-b pb-4">Familiares Registrados</h3>
        
        <div class="overflow-x-auto mb-8">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50/50 border-y border-gray-100">
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Documento</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Nombre Completo</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Parentesco</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Vive</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr *ngFor="let fam of familiares()" class="hover:bg-indigo-50/30 transition-colors group">
                <td class="px-6 py-4 text-sm font-medium text-gray-700">{{fam.docIdPariente}}-{{fam.perIdPariente}}</td>
                <td class="px-6 py-4 text-sm font-semibold text-gray-900">{{fam.apellido}}, {{fam.nombre}}</td>
                <td class="px-6 py-4 text-sm text-gray-600">{{getParentescoNombre(fam.parId)}}</td>
                <td class="px-6 py-4 text-sm text-gray-600">
                  <span [ngClass]="fam.vive === 1 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'" class="text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                    {{fam.vive === 1 ? 'Sí' : 'No'}}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <button (click)="deleteFamiliar(fam)" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100" title="Eliminar">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </td>
              </tr>
              <tr *ngIf="familiares().length === 0">
                <td colspan="5" class="px-6 py-12 text-center text-gray-400">
                  <p class="text-base font-medium">No se encontraron familiares registrados.</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Add New Form -->
        <div class="bg-gray-50 rounded-2xl p-6 border border-gray-100">
          <h3 class="text-lg font-bold text-gray-800 mb-6 flex items-center">
            <svg class="w-5 h-5 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            Agregar Nuevo Familiar
          </h3>
          
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Tipo de Documento</label>
                <select formControlName="docIdPariente" class="w-full bg-white border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Seleccione</option>
                  <option *ngFor="let doc of documentos" [value]="doc.docId">{{doc.nombre}}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Número Documento</label>
                <div class="flex gap-2">
                  <input type="number" formControlName="perIdPariente" class="w-full bg-white border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="Ej: 12345678">
                  <button type="button" (click)="buscarPersona()" class="px-4 bg-indigo-100 text-indigo-700 rounded-xl font-bold hover:bg-indigo-200 transition-colors" title="Buscar Persona">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  </button>
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Parentesco</label>
                <select formControlName="parId" class="w-full bg-white border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Seleccione</option>
                  <option *ngFor="let p of parentescos" [value]="p.parId">{{p.nombre}}</option>
                </select>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Apellido</label>
                <input type="text" formControlName="apellido" class="w-full bg-white border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Nombre</label>
                <input type="text" formControlName="nombre" class="w-full bg-white border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Sexo</label>
                <div class="flex gap-4 p-1 bg-white rounded-xl ring-1 ring-gray-200">
                   <button type="button" (click)="form.get('sexo')?.setValue('M')" [class]="form.get('sexo')?.value === 'M' ? 'flex-1 py-2 rounded-lg bg-blue-50 text-blue-700 font-bold' : 'flex-1 py-2 text-gray-400 font-medium'">Masculino</button>
                   <button type="button" (click)="form.get('sexo')?.setValue('F')" [class]="form.get('sexo')?.value === 'F' ? 'flex-1 py-2 rounded-lg bg-pink-50 text-pink-700 font-bold' : 'flex-1 py-2 text-gray-400 font-medium'">Femenino</button>
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Profesión</label>
                <select formControlName="proId" class="w-full bg-white border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                  <option [ngValue]="null">Ninguna</option>
                  <option *ngFor="let pro of profesiones" [value]="pro.proId">{{pro.carrera}}</option>
                </select>
              </div>

              <div class="space-y-2 flex items-end">
                <label class="flex items-center space-x-3 cursor-pointer py-3">
                  <input type="checkbox" formControlName="vive" class="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300">
                  <span class="text-sm font-bold text-gray-700 uppercase tracking-wider">¿Vive?</span>
                </label>
              </div>

            </div>

            <div class="flex justify-end mt-8">
              <button type="submit" [disabled]="form.invalid" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold rounded-xl shadow-md transition-all active:scale-95">
                Agregar Familiar
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  `
})
export class FamiliaManagerComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private familiaService = inject(FamiliaService);
  private personaService = inject(PersonaService);
  private documentoService = inject(DocumentoService);
  private profesionService = inject(ProfesionService);
  private parentescoService = inject(ParentescoService);

  editDocId!: number;
  editPerId!: number;
  alumno?: Persona;

  familiares = signal<Familia[]>([]);
  documentos: Documento[] = [];
  profesiones: Profesion[] = [];
  parentescos: Parentesco[] = [];

  form!: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      docIdPariente: [null, Validators.required],
      perIdPariente: [null, Validators.required],
      parId: [null, Validators.required],
      apellido: ['', Validators.required],
      nombre: ['', Validators.required],
      sexo: ['M', Validators.required],
      proId: [null],
      vive: [true]
    });

    this.documentoService.getAll().subscribe(d => this.documentos = d);
    this.profesionService.getAll().subscribe(p => this.profesiones = p);
    this.parentescoService.getAll().subscribe(p => this.parentescos = p);

    this.route.params.subscribe(params => {
      if (params['docId'] && params['perId']) {
        this.editDocId = +params['docId'];
        this.editPerId = +params['perId'];
        this.loadAlumno();
        this.loadFamiliares();
      }
    });
  }

  loadAlumno(): void {
    this.personaService.getById(this.editDocId, this.editPerId).subscribe(data => this.alumno = data);
  }

  loadFamiliares(): void {
    // In a real scenario with proper backend methods, we'd use a specific endpoint. 
    // Here we filter on the frontend as per standard generated behavior.
    this.familiaService.getAll().subscribe(data => {
      const filtered = data.filter(f => f.docId === this.editDocId && f.perId === this.editPerId);
      this.familiares.set(filtered);
    });
  }

  getParentescoNombre(parId: number): string {
    const found = this.parentescos.find(p => p.parId === parId);
    return found ? found.nombre : 'Desconocido';
  }

  buscarPersona(): void {
    const docId = this.form.get('docIdPariente')?.value;
    const perId = this.form.get('perIdPariente')?.value;
    if (!docId || !perId) {
      alert('Ingrese Tipo y Número de Documento para buscar.');
      return;
    }
    
    this.personaService.getById(docId, perId).subscribe({
      next: (p) => {
        this.form.patchValue({
          apellido: p.apellido,
          nombre: p.nombre,
          sexo: p.sexo,
          proId: p.proId
        });
      },
      error: () => {
        alert('Persona no encontrada. Puede ingresar los datos manualmente.');
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const formVal = this.form.getRawValue();
    
    // Primero, creamos/actualizamos la Persona pariente
    const pariente: Persona = {
      docId: formVal.docIdPariente,
      perId: formVal.perIdPariente,
      apellido: formVal.apellido,
      nombre: formVal.nombre,
      sexo: formVal.sexo,
      proId: formVal.proId,
      mascara: formVal.perIdPariente.toString(),
      id: 0
    };

    // Intentamos crear la persona (o actualizarla si existe). 
    // Como el backend genérico falla si ya existe en POST, intentamos get primero o upsert.
    // Para simplificar, lo intentaremos como un "put" si existe, o "post" si no.
    this.personaService.getById(pariente.docId, pariente.perId).pipe(
      switchMap(() => this.personaService.update(pariente.docId, pariente.perId, pariente)),
      catchError(() => this.personaService.create(pariente))
    ).subscribe({
      next: () => {
        // Persona pariente guardada, ahora guardamos el registro de Familia
        const nuevaFamilia: Familia = {
          docId: this.editDocId,
          perId: this.editPerId,
          docIdPariente: formVal.docIdPariente,
          perIdPariente: formVal.perIdPariente,
          parId: formVal.parId,
          apellido: formVal.apellido,
          nombre: formVal.nombre,
          sexo: formVal.sexo,
          proId: formVal.proId,
          vive: formVal.vive ? 1 : 0,
          clave: 0
        };

        // El backend generic might not support composite PK update easily if it requires 4 PKs
        // Let's create it
        this.familiaService.create(nuevaFamilia).subscribe({
          next: () => {
            this.form.reset({ docIdPariente: null, perIdPariente: null, parId: null, sexo: 'M', vive: true });
            this.loadFamiliares();
          },
          error: (err) => {
            alert('Error al guardar el vínculo familiar.');
            console.error(err);
          }
        });
      },
      error: (err) => {
        alert('Error al guardar los datos del pariente.');
        console.error(err);
      }
    });
  }

  deleteFamiliar(fam: Familia): void {
    if (confirm('¿Desea eliminar este familiar?')) {
      this.familiaService.delete(fam.docId, fam.perId, fam.docIdPariente, fam.perIdPariente).subscribe({
        next: () => this.loadFamiliares(),
        error: (err) => console.error(err)
      });
    }
  }
}
