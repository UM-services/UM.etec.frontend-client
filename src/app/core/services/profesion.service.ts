import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Profesion } from '../../shared/models/profesion.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ProfesionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/profesiones`;
  getAll(): Observable<Profesion[]> { return this.http.get<Profesion[]>(this.apiUrl); }
  getById(proId: number): Observable<Profesion> { return this.http.get<Profesion>(`${this.apiUrl}/${proId}`); }
  create(item: Profesion): Observable<Profesion> { return this.http.post<Profesion>(this.apiUrl, item); }
  update(proId: number, item: Profesion): Observable<Profesion> { return this.http.put<Profesion>(`${this.apiUrl}/${proId}`, item); }
  delete(proId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${proId}`); }
}