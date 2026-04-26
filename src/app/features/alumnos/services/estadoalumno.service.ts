import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EstadoAlumno } from '../models/estadoalumno.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EstadoAlumnoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/estadoalumno`;

  cambiarEstado(estado: EstadoAlumno): Observable<EstadoAlumno> {
    return this.http.post<EstadoAlumno>(`${this.apiUrl}/cambiar`, estado);
  }

  getActualByPersona(perID: number, docID: number): Observable<EstadoAlumno[]> {
    return this.http.get<EstadoAlumno[]>(`${this.apiUrl}/persona/${perID}/${docID}`);
  }

  getHistoricoByPersona(perID: number, docID: number): Observable<EstadoAlumno[]> {
    return this.http.get<EstadoAlumno[]>(`${this.apiUrl}/persona/${perID}/${docID}/historico`);
  }
}
