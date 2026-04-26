import os

model_dir = "src/app/features/alumnos/models"
svc_dir = "src/app/features/alumnos/services"
comp_dir = "src/app/features/alumnos/components/alumno-carreras"

os.makedirs(model_dir, exist_ok=True)
os.makedirs(svc_dir, exist_ok=True)
os.makedirs(comp_dir, exist_ok=True)

# 1. Model
model_content = """export interface AluCarrera {
  perID: number;
  docID: number;
  facID: number;
  plaID: number;
  carID: number;
  oblRen?: number;
  oblTot?: number;
  optRen?: number;
  optTot?: number;
  promSinAp?: number;
  cantSinAp?: number;
  promConAp?: number;
  cantConAp?: number;
  promSinApEsp?: number;
  cantSinApEsp?: number;
  promConApEsp?: number;
  cantConApEsp?: number;
  id?: number;
}
"""
with open(f"{model_dir}/alucarrera.model.ts", "w") as f:
    f.write(model_content)

# 2. Service
svc_content = """import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AluCarrera } from '../models/alucarrera.model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AluCarreraService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/alucarreras`;

  getCarrerasPorAlumno(facID: number, perID: number, docID: number): Observable<AluCarrera[]> {
    return this.http.get<AluCarrera[]>(`${this.apiUrl}/persona/${facID}/${perID}/${docID}`);
  }

  agregarCarrera(carrera: AluCarrera): Observable<AluCarrera> {
    return this.http.post<AluCarrera>(this.apiUrl, carrera);
  }

  eliminarCarrera(facID: number, perID: number, docID: number, plaID: number, carID: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${facID}/${perID}/${docID}/${plaID}/${carID}`);
  }
}
"""
with open(f"{svc_dir}/alucarrera.service.ts", "w") as f:
    f.write(svc_content)

print("Frontend setup generated!")
