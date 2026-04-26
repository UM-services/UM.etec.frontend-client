import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tarea } from '../../shared/models/tarea.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class TareaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/tareas`;
  getAll(): Observable<Tarea[]> { return this.http.get<Tarea[]>(this.apiUrl); }
  getById(form: number, tarId: number): Observable<Tarea> { return this.http.get<Tarea>(`${this.apiUrl}/${form}/${tarId}`); }
  create(item: Tarea): Observable<Tarea> { return this.http.post<Tarea>(this.apiUrl, item); }
  update(form: number, tarId: number, item: Tarea): Observable<Tarea> { return this.http.put<Tarea>(`${this.apiUrl}/${form}/${tarId}`, item); }
  delete(form: number, tarId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${form}/${tarId}`); }
}