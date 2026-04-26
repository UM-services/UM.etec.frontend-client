import { Injectable, inject } from '@angular/core';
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
