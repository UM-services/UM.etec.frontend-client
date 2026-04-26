import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Titulo } from '../../shared/models/titulo.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class TituloService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/titulos`;
  getAll(): Observable<Titulo[]> { return this.http.get<Titulo[]>(this.apiUrl); }
  getById(ttiId: number, titId: number): Observable<Titulo> { return this.http.get<Titulo>(`${this.apiUrl}/${ttiId}/${titId}`); }
  create(item: Titulo): Observable<Titulo> { return this.http.post<Titulo>(this.apiUrl, item); }
  update(ttiId: number, titId: number, item: Titulo): Observable<Titulo> { return this.http.put<Titulo>(`${this.apiUrl}/${ttiId}/${titId}`, item); }
  delete(ttiId: number, titId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${ttiId}/${titId}`); }
}