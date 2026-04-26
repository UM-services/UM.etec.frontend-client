import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Provincia } from '../../shared/models/provincia.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ProvinciaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/provincias`;
  getAll(): Observable<Provincia[]> { return this.http.get<Provincia[]>(this.apiUrl); }
  getById(facId: number, prvId: number): Observable<Provincia> { return this.http.get<Provincia>(`${this.apiUrl}/${facId}/${prvId}`); }
  create(item: Provincia): Observable<Provincia> { return this.http.post<Provincia>(this.apiUrl, item); }
  update(facId: number, prvId: number, item: Provincia): Observable<Provincia> { return this.http.put<Provincia>(`${this.apiUrl}/${facId}/${prvId}`, item); }
  delete(facId: number, prvId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}/${prvId}`); }
}