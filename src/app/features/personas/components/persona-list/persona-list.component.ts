import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PersonaService } from '../../../../core/services/persona.service';
import { Persona } from '../../../../shared/models/persona.model';

@Component({
  selector: 'app-persona-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="space-y-6 animate-in fade-in duration-500">
      <!-- Header Area -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Gestión de Alumnos</h2>
          <p class="text-gray-500 text-sm mt-1">Administra la información personal de los estudiantes registrados.</p>
        </div>
        <button routerLink="new" class="inline-flex items-center px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Nuevo Alumno
        </button>
      </div>

      <!-- Buscador y Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <!-- Buscador -->
        <div class="md:col-span-2 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm flex items-center">
          <div class="pl-4 pr-2 text-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <input 
            type="text" 
            placeholder="Buscar por nombre o apellido..." 
            class="w-full py-3 px-2 bg-transparent border-0 outline-none text-gray-700 placeholder-gray-400 focus:ring-0"
            (input)="searchTerm.set($any($event.target).value)"
          >
        </div>

        <!-- Total Stats -->
        <div class="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between px-6">
          <div class="text-sm text-gray-500 font-medium uppercase tracking-wider">Total Filtrados</div>
          <div class="text-2xl font-bold text-indigo-600">{{filteredItems().length}}</div>
        </div>
      </div>

      <!-- Table Card -->
      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50/50 border-b border-gray-100">
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Documento</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Nombre Completo</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">Sexo</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr *ngFor="let item of filteredItems()" class="hover:bg-indigo-50/30 transition-colors group">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <span class="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded mr-2">{{item.docId}}</span>
                    <span class="text-sm font-medium text-gray-700 tracking-tight">{{item.perId}}</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm font-semibold text-gray-900 capitalize">{{item.apellido}}, {{item.nombre}}</div>
                </td>
                <td class="px-6 py-4 text-center">
                  <span [ngClass]="item.sexo === 'M' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'" class="text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                    {{item.sexo === 'M' ? 'Masculino' : 'Femenino'}}
                  </span>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a [routerLink]="[item.docId, item.perId, 'edit']" class="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors" title="Editar Alumno">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                    </a>
                    <button (click)="deletePersona(item.docId, item.perId)" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
              <!-- Empty State -->
              <tr *ngIf="filteredItems().length === 0">
                <td colspan="4" class="px-6 py-20 text-center text-gray-400">
                  <svg class="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  <p class="text-lg font-medium">No se encontraron alumnos</p>
                  <p class="text-sm" *ngIf="searchTerm()">No hay coincidencias para "{{searchTerm()}}".</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class PersonaListComponent implements OnInit {
  items = signal<Persona[]>([]);
  searchTerm = signal<string>('');
  
  // Computa la lista filtrada automáticamente cuando 'items' o 'searchTerm' cambian
  filteredItems = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const allItems = this.items();
    
    if (!term) return allItems;
    
    return allItems.filter(p => 
      (p.nombre && p.nombre.toLowerCase().includes(term)) || 
      (p.apellido && p.apellido.toLowerCase().includes(term))
    );
  });

  private service = inject(PersonaService);

  ngOnInit(): void { this.load(); }

  load(): void {
    this.service.getAll().subscribe({
      next: (data: Persona[]) => this.items.set(data),
      error: (err: any) => console.error('Error fetching personas', err)
    });
  }

  deletePersona(docId: number, perId: number): void {
    if (confirm('¿Deseas eliminar permanentemente a este alumno?')) {
      this.service.delete(docId, perId).subscribe({
        next: () => this.load()
      });
    }
  }
}
