import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ColegioService } from '../../../../core/services/colegio.service';
import { Colegio } from '../../../../shared/models/colegio.model';

@Component({
  selector: 'app-colegio-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="max-w-2xl mx-auto py-8 animate-in slide-in-from-bottom-4 duration-500">
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div class="bg-indigo-600 px-8 py-10 text-white">
          <h2 class="text-2xl font-bold">{{ isEditMode ? 'Editar' : 'Nueva' }} Colegio</h2>
        </div>
        <div class="p-8 space-y-6">
          <div class="grid grid-cols-1 gap-6">
            
            <div class="space-y-2">
              <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">facId</label>
              <input type="number" 
                     formControlName="facId" 
                     [readonly]="isEditMode && true"
                     class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                     [class.opacity-50]="isEditMode && true">
            </div>
            <div class="space-y-2">
              <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">colId</label>
              <input type="number" 
                     formControlName="colId" 
                     [readonly]="isEditMode && true"
                     class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                     [class.opacity-50]="isEditMode && true">
            </div>
            <div class="space-y-2">
              <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">nombre</label>
              <input type="text" 
                     formControlName="nombre" 
                     [readonly]="isEditMode && false"
                     class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                     [class.opacity-50]="isEditMode && false">
            </div>
            <div class="space-y-2">
              <label class="text-xs font-bold text-gray-500 uppercase tracking-wider">clave</label>
              <input type="number" 
                     formControlName="clave" 
                     [readonly]="isEditMode && false"
                     class="w-full bg-gray-50 border-0 rounded-xl p-3 ring-1 ring-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                     [class.opacity-50]="isEditMode && false">
            </div>
          </div>
          <div class="flex items-center justify-end gap-4 pt-6 border-t border-gray-50">
            <button type="button" routerLink="/colegios" class="text-gray-400 font-bold hover:text-gray-600 transition-colors">Cancelar</button>
            <button type="submit" [disabled]="form.invalid" class="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-30">
              Guardar
            </button>
          </div>
        </div>
      </form>
    </div>
  `
})
export class ColegioFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private service = inject(ColegioService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form!: FormGroup;
  isEditMode = false;
  editPks: any = {};

  ngOnInit(): void {
    this.form = this.fb.group({
      facId: [null, Validators.required], colId: [null, Validators.required], nombre: [null, Validators.required], clave: [null, Validators.required]
    });

    this.route.params.subscribe(params => {
      if (params['facId'] && params['colId']) {
        this.isEditMode = true;
        this.editPks.facId = +params['facId'];
        this.editPks.colId = +params['colId'];
        this.service.getById(this.editPks.facId!, this.editPks.colId!).subscribe(data => this.form.patchValue(data));
      }
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const data = this.form.getRawValue();
    const action = this.isEditMode 
      ? this.service.update(this.editPks.facId!, this.editPks.colId!, data)
      : this.service.create(data);
    
    action.subscribe(() => this.router.navigate(['/colegios']));
  }
}
