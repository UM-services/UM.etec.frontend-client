import os

def create_file(path, content):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w') as f:
        f.write(content)

entities = {
    "Domicilio": {
        "fields": [
            ("id", "number?"), ("personaId", "number"), ("documentoId", "number"),
            ("calle", "string"), ("puerta", "string"), ("piso", "string"), ("dpto", "string"),
            ("telefono", "string"), ("movil", "string"), ("mailPersonal", "string"), ("mailInstitucional", "string")
        ]
    },
    "Familia": {
        "fields": [
            ("id", "number?"), ("clave", "number"), ("perId", "number"), ("docId", "number"),
            ("apellido", "string"), ("nombre", "string"), ("sexo", "string"), ("vive", "number")
        ]
    },
    "Profesion": {
        "fields": [
            ("id", "number?"), ("proId", "number"), ("carrera", "string"), ("titulo", "string"), ("iniciales", "string")
        ]
    },
    "TituloPersona": {
        "fields": [
            ("id", "number?"), ("clave", "number"), ("perId", "number"), ("docId", "number"),
            ("anho", "number"), ("observaciones", "string"), ("provisorio", "number")
        ]
    }
}

for entity, config in entities.items():
    lower_entity = entity.lower()
    
    # Model
    model_fields = "\n".join([f"  {n}: {t};" for n, t in config["fields"]])
    model_content = f"""export interface {entity} {{
{model_fields}
}}
"""
    create_file(f"src/app/shared/models/{lower_entity}.model.ts", model_content)

    # Service
    service_content = f"""import {{ Injectable, inject }} from '@angular/core';
import {{ HttpClient }} from '@angular/common/http';
import {{ Observable }} from 'rxjs';
import {{ {entity} }} from '../../shared/models/{lower_entity}.model';

@Injectable({{
  providedIn: 'root'
}})
export class {entity}Service {{
  private http = inject(HttpClient);
  private apiUrl = '/api/{lower_entity}s';

  getAll(): Observable<{entity}[]> {{
    return this.http.get<{entity}[]>(this.apiUrl);
  }}

  getById(id: number): Observable<{entity}> {{
    return this.http.get<{entity}>(`${{this.apiUrl}}/${{id}}`);
  }}

  create(item: {entity}): Observable<{entity}> {{
    return this.http.post<{entity}>(this.apiUrl, item);
  }}

  update(id: number, item: {entity}): Observable<{entity}> {{
    return this.http.put<{entity}>(`${{this.apiUrl}}/${{id}}`, item);
  }}

  delete(id: number): Observable<void> {{
    return this.http.delete<void>(`${{this.apiUrl}}/${{id}}`);
  }}
}}
"""
    create_file(f"src/app/core/services/{lower_entity}.service.ts", service_content)

print("Generated frontend services and models successfully.")
