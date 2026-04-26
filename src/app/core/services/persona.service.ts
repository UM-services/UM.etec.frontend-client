import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Persona } from '../../shared/models/persona.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class PersonaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/personas`;
  getAll(): Observable<Persona[]> { return this.http.get<Persona[]>(this.apiUrl); }
  getById(docId: number, perId: number): Observable<Persona> { return this.http.get<Persona>(`${this.apiUrl}/${docId}/${perId}`); }
  create(item: Persona): Observable<Persona> { return this.http.post<Persona>(this.apiUrl, item); }
  update(docId: number, perId: number, item: Persona): Observable<Persona> { return this.http.put<Persona>(`${this.apiUrl}/${docId}/${perId}`, item); }
  delete(docId: number, perId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${docId}/${perId}`); }
}