import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Secundario } from '../../shared/models/secundario.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class SecundarioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/secundarios`;
  getAll(): Observable<Secundario[]> { return this.http.get<Secundario[]>(this.apiUrl); }
  getById(facId: number, perId: number, docId: number): Observable<Secundario> { return this.http.get<Secundario>(`${this.apiUrl}/${facId}/${perId}/${docId}`); }
  create(item: Secundario): Observable<Secundario> { return this.http.post<Secundario>(this.apiUrl, item); }
  update(facId: number, perId: number, docId: number, item: Secundario): Observable<Secundario> { return this.http.put<Secundario>(`${this.apiUrl}/${facId}/${perId}/${docId}`, item); }
  delete(facId: number, perId: number, docId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}/${perId}/${docId}`); }
}