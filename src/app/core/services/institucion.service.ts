import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Institucion } from '../../shared/models/institucion.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class InstitucionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/instituciones`;
  getAll(): Observable<Institucion[]> { return this.http.get<Institucion[]>(this.apiUrl); }
  getById(ttiId: number, insId: number): Observable<Institucion> { return this.http.get<Institucion>(`${this.apiUrl}/${ttiId}/${insId}`); }
  create(item: Institucion): Observable<Institucion> { return this.http.post<Institucion>(this.apiUrl, item); }
  update(ttiId: number, insId: number, item: Institucion): Observable<Institucion> { return this.http.put<Institucion>(`${this.apiUrl}/${ttiId}/${insId}`, item); }
  delete(ttiId: number, insId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${ttiId}/${insId}`); }
}