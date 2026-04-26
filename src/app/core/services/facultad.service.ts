import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Facultad } from '../../shared/models/facultad.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class FacultadService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/facultades`;
  getAll(): Observable<Facultad[]> { return this.http.get<Facultad[]>(this.apiUrl); }
  getById(facId: number): Observable<Facultad> { return this.http.get<Facultad>(`${this.apiUrl}/${facId}`); }
  create(item: Facultad): Observable<Facultad> { return this.http.post<Facultad>(this.apiUrl, item); }
  update(facId: number, item: Facultad): Observable<Facultad> { return this.http.put<Facultad>(`${this.apiUrl}/${facId}`, item); }
  delete(facId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}`); }
}