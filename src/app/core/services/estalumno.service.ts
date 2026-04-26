import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EstAlumno } from '../../shared/models/estalumno.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EstAlumnoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/estalumnos`;
  
  getAll(): Observable<EstAlumno[]> {
    return this.http.get<EstAlumno[]>(this.apiUrl);
  }
}
