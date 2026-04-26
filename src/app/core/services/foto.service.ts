import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Foto } from '../../shared/models/foto.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class FotoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/fotos`;
  getAll(): Observable<Foto[]> { return this.http.get<Foto[]>(this.apiUrl); }
  getById(perId: number, docId: number): Observable<Foto> { return this.http.get<Foto>(`${this.apiUrl}/${perId}/${docId}`); }
  create(item: Foto): Observable<Foto> { return this.http.post<Foto>(this.apiUrl, item); }
  update(perId: number, docId: number, item: Foto): Observable<Foto> { return this.http.put<Foto>(`${this.apiUrl}/${perId}/${docId}`, item); }
  delete(perId: number, docId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${perId}/${docId}`); }
}