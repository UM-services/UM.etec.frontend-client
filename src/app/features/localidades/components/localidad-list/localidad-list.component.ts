import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LocalidadService } from '../../../../core/services/localidad.service';
import { ProvinciaService } from '../../../../core/services/provincia.service';
import { Localidad } from '../../../../shared/models/localidad.model';
import { Provincia } from '../../../../shared/models/provincia.model';

@Component({
  selector: 'app-localidad-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="space-y-6 animate-in fade-in duration-500">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 class="text-2xl font-bold text-gray-800">Gestión de Localidad</h2>
          <p class="text-gray-500 text-sm mt-1">Administra los registros del catálogo del sistema.</p>
        </div>
        <button class="inline-flex items-center px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-95">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          Nuevo Registro
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div class="md:col-span-1 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm flex items-center pr-2">
          <select 
            class="w-full py-3 px-2 bg-transparent border-0 outline-none text-gray-700 focus:ring-0 appearance-none cursor-pointer"
            (change)="selectedProvincia.set(+$any($event.target).value)"
          >
            <option value="0">Todas las Provincias</option>
            <option *ngFor="let p of provincias()" [value]="p.prvId">{{p.nombre}}</option>
          </select>
        </div>

        <div class="md:col-span-2 bg-white p-2 rounded-2xl border border-gray-100 shadow-sm flex items-center">
          <div class="pl-4 pr-2 text-gray-400">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </div>
          <input 
            type="text" 
            placeholder="Buscar por nombre..." 
            class="w-full py-3 px-2 bg-transparent border-0 outline-none text-gray-700 placeholder-gray-400 focus:ring-0"
            (input)="searchTerm.set($any($event.target).value)"
          >
        </div>

        <div class="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between px-6">
          <div class="text-sm text-gray-500 font-medium uppercase tracking-wider">Total Filtrados</div>
          <div class="text-2xl font-bold text-indigo-600">{{filteredItems().length}}</div>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-50/50 border-b border-gray-100">
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">ID Compuesto</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Provincia</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Localidad</th>
                <th class="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50">
              <tr *ngFor="let item of filteredItems()" class="hover:bg-indigo-50/30 transition-colors group">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <span class="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded mr-2">{{item.facId}}-{{item.prvId}}-{{item.locId}}</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm text-gray-500">{{getProvinciaNombre(item.prvId)}}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm font-semibold text-gray-900">{{item.nombre || '-'}}</div>
                </td>
                <td class="px-6 py-4 text-right">
                  <div class="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button class="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors" title="Editar">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                    </button>
                    <button (click)="deleteItem(item.facId, item.prvId, item.locId)" class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
              <tr *ngIf="filteredItems().length === 0">
                <td colspan="4" class="px-6 py-20 text-center text-gray-400">
                  <svg class="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                  <p class="text-lg font-medium">No se encontraron localidades</p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class LocalidadListComponent implements OnInit {
  items = signal<Localidad[]>([]);
  provincias = signal<Provincia[]>([]);
  
  searchTerm = signal<string>('');
  selectedProvincia = signal<number>(0);
  
  filteredItems = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const provId = this.selectedProvincia();
    
    return this.items().filter(p => {
      const matchTerm = !term || (p.nombre && String(p.nombre).toLowerCase().includes(term));
      const matchProv = provId === 0 || p.prvId === provId;
      return matchTerm && matchProv;
    });
  });

  private service = inject(LocalidadService);
  private provinciaService = inject(ProvinciaService);

  ngOnInit(): void { 
    this.load(); 
    this.loadProvincias();
  }

  load(): void {
    this.service.getAll().subscribe({
      next: (data: Localidad[]) => this.items.set(data),
      error: (err: any) => console.error('Error fetching Localidad', err)
    });
  }

  loadProvincias(): void {
    this.provinciaService.getAll().subscribe(data => this.provincias.set(data));
  }

  getProvinciaNombre(prvId: number): string {
    const prov = this.provincias().find(p => p.prvId === prvId);
    return prov ? prov.nombre : `ID: ${prvId}`;
  }

  deleteItem(facId: number, prvId: number, locId: number): void {
    if (confirm('¿Deseas eliminar permanentemente este registro?')) {
      this.service.delete(facId, prvId, locId).subscribe({
        next: () => this.load()
      });
    }
  }
}
