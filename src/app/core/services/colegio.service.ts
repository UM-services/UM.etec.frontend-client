import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Colegio } from '../../shared/models/colegio.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ColegioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/colegios`;
  getAll(): Observable<Colegio[]> { return this.http.get<Colegio[]>(this.apiUrl); }
  getById(facId: number, colId: number): Observable<Colegio> { return this.http.get<Colegio>(`${this.apiUrl}/${facId}/${colId}`); }
  create(item: Colegio): Observable<Colegio> { return this.http.post<Colegio>(this.apiUrl, item); }
  update(facId: number, colId: number, item: Colegio): Observable<Colegio> { return this.http.put<Colegio>(`${this.apiUrl}/${facId}/${colId}`, item); }
  delete(facId: number, colId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}/${colId}`); }
}