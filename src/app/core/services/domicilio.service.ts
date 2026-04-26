import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Domicilio } from '../../shared/models/domicilio.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class DomicilioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/domicilios`;
  getAll(): Observable<Domicilio[]> { return this.http.get<Domicilio[]>(this.apiUrl); }
  getById(docId: number, perId: number): Observable<Domicilio> { return this.http.get<Domicilio>(`${this.apiUrl}/${docId}/${perId}`); }
  create(item: Domicilio): Observable<Domicilio> { return this.http.post<Domicilio>(this.apiUrl, item); }
  update(docId: number, perId: number, item: Domicilio): Observable<Domicilio> { return this.http.put<Domicilio>(`${this.apiUrl}/${docId}/${perId}`, item); }
  delete(docId: number, perId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${docId}/${perId}`); }
}