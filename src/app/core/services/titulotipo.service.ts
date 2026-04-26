import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TituloTipo } from '../../shared/models/titulotipo.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class TituloTipoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/titulotipos`;
  getAll(): Observable<TituloTipo[]> { return this.http.get<TituloTipo[]>(this.apiUrl); }
  getById(ttiId: number): Observable<TituloTipo> { return this.http.get<TituloTipo>(`${this.apiUrl}/${ttiId}`); }
  create(item: TituloTipo): Observable<TituloTipo> { return this.http.post<TituloTipo>(this.apiUrl, item); }
  update(ttiId: number, item: TituloTipo): Observable<TituloTipo> { return this.http.put<TituloTipo>(`${this.apiUrl}/${ttiId}`, item); }
  delete(ttiId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${ttiId}`); }
}