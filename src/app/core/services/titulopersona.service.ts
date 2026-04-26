import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TituloPersona } from '../../shared/models/titulopersona.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class TituloPersonaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/titulopersonas`;
  getAll(): Observable<TituloPersona[]> { return this.http.get<TituloPersona[]>(this.apiUrl); }
  getById(docId: number, perId: number, ttiId: number, tipId: number): Observable<TituloPersona> { return this.http.get<TituloPersona>(`${this.apiUrl}/${docId}/${perId}/${ttiId}/${tipId}`); }
  create(item: TituloPersona): Observable<TituloPersona> { return this.http.post<TituloPersona>(this.apiUrl, item); }
  update(docId: number, perId: number, ttiId: number, tipId: number, item: TituloPersona): Observable<TituloPersona> { return this.http.put<TituloPersona>(`${this.apiUrl}/${docId}/${perId}/${ttiId}/${tipId}`, item); }
  delete(docId: number, perId: number, ttiId: number, tipId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${docId}/${perId}/${ttiId}/${tipId}`); }
}