import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Feriado } from '../../shared/models/feriado.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class FeriadoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/feriados`;
  getAll(): Observable<Feriado[]> { return this.http.get<Feriado[]>(this.apiUrl); }
  getById(fecha: string): Observable<Feriado> { return this.http.get<Feriado>(`${this.apiUrl}/${fecha}`); }
  create(item: Feriado): Observable<Feriado> { return this.http.post<Feriado>(this.apiUrl, item); }
  update(fecha: string, item: Feriado): Observable<Feriado> { return this.http.put<Feriado>(`${this.apiUrl}/${fecha}`, item); }
  delete(fecha: string): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${fecha}`); }
}