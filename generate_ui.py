import os

def create_file(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)

components = {
    "Institucion": "instituciones",
    "Colegio": "colegios",
    "Titulo": "titulos"
}

for entity, route in components.items():
    lower_entity = entity.lower()
    
    component_content = f"""import {{ Component, OnInit, inject }} from '@angular/core';
import {{ CommonModule }} from '@angular/common';
import {{ {entity}Service }} from '../../../core/services/{lower_entity}.service';
import {{ {entity} }} from '../../../shared/models/{lower_entity}.model';

@Component({{
  selector: 'app-{lower_entity}-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto p-4">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-2xl font-bold text-gray-800">Listado de {entity}es</h2>
      </div>
      <div class="bg-white shadow-md rounded-lg overflow-hidden">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre/Descripción</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr *ngFor="let item of items" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{{{item.id}}}}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{{{item.nombre || item.descripcion || '-'}}}}</td>
            </tr>
            <tr *ngIf="items.length === 0">
              <td colspan="2" class="px-6 py-4 text-center text-sm text-gray-500">No hay registros.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
}})
export class {entity}ListComponent implements OnInit {{
  items: {entity}[] = [];
  private service = inject({entity}Service);

  ngOnInit(): void {{
    this.service.getAll().subscribe({{
      next: (data) => this.items = data,
      error: (err) => console.error('Error fetching {lower_entity}s', err)
    }});
  }}
}}
"""
    create_file(f"src/app/features/{route}/components/{lower_entity}-list/{lower_entity}-list.component.ts", component_content)

    routes_content = f"""import {{ Routes }} from '@angular/router';
import {{ {entity}ListComponent }} from './components/{lower_entity}-list/{lower_entity}-list.component';

export const {entity.upper()}_ROUTES: Routes = [
  {{ path: '', component: {entity}ListComponent }}
];
"""
    create_file(f"src/app/features/{route}/{route}.routes.ts", routes_content)

print("UI components and routes generated.")
