import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Nacimiento } from '../../shared/models/nacimiento.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class NacimientoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/nacimientos`;
  getAll(): Observable<Nacimiento[]> { return this.http.get<Nacimiento[]>(this.apiUrl); }
  getById(perId: number, docId: number): Observable<Nacimiento> { return this.http.get<Nacimiento>(`${this.apiUrl}/${perId}/${docId}`); }
  create(item: Nacimiento): Observable<Nacimiento> { return this.http.post<Nacimiento>(this.apiUrl, item); }
  update(perId: number, docId: number, item: Nacimiento): Observable<Nacimiento> { return this.http.put<Nacimiento>(`${this.apiUrl}/${perId}/${docId}`, item); }
  delete(perId: number, docId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${perId}/${docId}`); }
}