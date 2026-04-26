import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autorizacion } from '../../shared/models/autorizacion.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class AutorizacionService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/autorizaciones`;
  getAll(): Observable<Autorizacion[]> { return this.http.get<Autorizacion[]>(this.apiUrl); }
  getById(facultadId: number, usuarioId: string, formularioId: number, tareaId: number): Observable<Autorizacion> { return this.http.get<Autorizacion>(`${this.apiUrl}/${facultadId}/${usuarioId}/${formularioId}/${tareaId}`); }
  create(item: Autorizacion): Observable<Autorizacion> { return this.http.post<Autorizacion>(this.apiUrl, item); }
  update(facultadId: number, usuarioId: string, formularioId: number, tareaId: number, item: Autorizacion): Observable<Autorizacion> { return this.http.put<Autorizacion>(`${this.apiUrl}/${facultadId}/${usuarioId}/${formularioId}/${tareaId}`, item); }
  delete(facultadId: number, usuarioId: string, formularioId: number, tareaId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facultadId}/${usuarioId}/${formularioId}/${tareaId}`); }
}