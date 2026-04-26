import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Localidad } from '../../shared/models/localidad.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class LocalidadService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/localidades`;
  getAll(): Observable<Localidad[]> { return this.http.get<Localidad[]>(this.apiUrl); }
  getById(facId: number, prvId: number, locId: number): Observable<Localidad> { return this.http.get<Localidad>(`${this.apiUrl}/${facId}/${prvId}/${locId}`); }
  create(item: Localidad): Observable<Localidad> { return this.http.post<Localidad>(this.apiUrl, item); }
  update(facId: number, prvId: number, locId: number, item: Localidad): Observable<Localidad> { return this.http.put<Localidad>(`${this.apiUrl}/${facId}/${prvId}/${locId}`, item); }
  delete(facId: number, prvId: number, locId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}/${prvId}/${locId}`); }
}