import os
import json

def create_file(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)

with open("../backend/entities.json", "r") as f:
    entities = json.load(f)

for entity, config in entities.items():
    lower_entity = entity.lower()
    
    # Model type mapping
    type_map = {"String": "string", "Integer": "number", "Long": "number", "BigDecimal": "number"}
    
    # Model
    model_fields = "\n".join([f"  {n}: {type_map.get(t, 'any')};" for t, n, _ in config["fields"] if n != 'id'])
    model_content = f"export interface {entity} {{\n  id?: number;\n{model_fields}\n}}\n"
    create_file(f"src/app/shared/models/{lower_entity}.model.ts", model_content)

    # Service
    service_content = f"import {{ Injectable, inject }} from '@angular/core';\nimport {{ HttpClient }} from '@angular/common/http';\nimport {{ Observable }} from 'rxjs';\nimport {{ {entity} }} from '../../shared/models/{lower_entity}.model';\n\n@Injectable({{\n  providedIn: 'root'\n}})\nexport class {entity}Service {{\n  private http = inject(HttpClient);\n  private apiUrl = '/api/{lower_entity}s';\n\n  getAll(): Observable<{entity}[]> {{\n    return this.http.get<{entity}[]>(this.apiUrl);\n  }}\n\n  getById(id: number): Observable<{entity}> {{\n    return this.http.get<{entity}>(`${{this.apiUrl}}/${{id}}`);\n  }}\n\n  create(item: {entity}): Observable<{entity}> {{\n    return this.http.post<{entity}>(this.apiUrl, item);\n  }}\n\n  update(id: number, item: {entity}): Observable<{entity}> {{\n    return this.http.put<{entity}>(`${{this.apiUrl}}/${{id}}`, item);\n  }}\n\n  delete(id: number): Observable<void> {{\n    return this.http.delete<void>(`${{this.apiUrl}}/${{id}}`);\n  }}\n}}\n"
    create_file(f"src/app/core/services/{lower_entity}.service.ts", service_content)

print("Generated extra frontend files successfully.")
