import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../../shared/models/usuario.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/usuarios`;
  getAll(): Observable<Usuario[]> { return this.http.get<Usuario[]>(this.apiUrl); }
  getById(facId: number, usuId: string): Observable<Usuario> { return this.http.get<Usuario>(`${this.apiUrl}/${facId}/${usuId}`); }
  create(item: Usuario): Observable<Usuario> { return this.http.post<Usuario>(this.apiUrl, item); }
  update(facId: number, usuId: string, item: Usuario): Observable<Usuario> { return this.http.put<Usuario>(`${this.apiUrl}/${facId}/${usuId}`, item); }
  delete(facId: number, usuId: string): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${facId}/${usuId}`); }
}