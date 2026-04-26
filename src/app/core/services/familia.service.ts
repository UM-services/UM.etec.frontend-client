import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Familia } from '../../shared/models/familia.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class FamiliaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/familias`;
  getAll(): Observable<Familia[]> { return this.http.get<Familia[]>(this.apiUrl); }
  getById(docId: number, perId: number, docIdPariente: number, perIdPariente: number): Observable<Familia> { return this.http.get<Familia>(`${this.apiUrl}/${docId}/${perId}/${docIdPariente}/${perIdPariente}`); }
  create(item: Familia): Observable<Familia> { return this.http.post<Familia>(this.apiUrl, item); }
  update(docId: number, perId: number, docIdPariente: number, perIdPariente: number, item: Familia): Observable<Familia> { return this.http.put<Familia>(`${this.apiUrl}/${docId}/${perId}/${docIdPariente}/${perIdPariente}`, item); }
  delete(docId: number, perId: number, docIdPariente: number, perIdPariente: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${docId}/${perId}/${docIdPariente}/${perIdPariente}`); }
}