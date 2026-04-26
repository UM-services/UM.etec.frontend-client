import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Nacion } from '../../shared/models/nacion.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class NacionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/naciones`;
  getAll(): Observable<Nacion[]> { return this.http.get<Nacion[]>(this.apiUrl); }
  getById(facId: number, nacId: number): Observable<Nacion> { return this.http.get<Nacion>(`${this.apiUrl}/${facId}/${nacId}`); }
  create(item: Nacion): Observable<Nacion> { return this.http.post<Nacion>(this.apiUrl, item); }
  update(facId: number, nacId: number, item: Nacion): Observable<Nacion> { return this.http.put<Nacion>(`${this.apiUrl}/${facId}/${nacId}`, item); }
  delete(facId: number, nacId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}/${nacId}`); }
}