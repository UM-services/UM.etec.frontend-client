import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Correo } from '../../shared/models/correo.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class CorreoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/correos`;
  getAll(): Observable<Correo[]> { return this.http.get<Correo[]>(this.apiUrl); }
  getById(docId: number, perId: number): Observable<Correo> { return this.http.get<Correo>(`${this.apiUrl}/${docId}/${perId}`); }
  create(item: Correo): Observable<Correo> { return this.http.post<Correo>(this.apiUrl, item); }
  update(docId: number, perId: number, item: Correo): Observable<Correo> { return this.http.put<Correo>(`${this.apiUrl}/${docId}/${perId}`, item); }
  delete(docId: number, perId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${docId}/${perId}`); }
}