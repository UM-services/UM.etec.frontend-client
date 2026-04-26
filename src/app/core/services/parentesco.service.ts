import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Parentesco } from '../../shared/models/parentesco.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class ParentescoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/parentescos`;
  getAll(): Observable<Parentesco[]> { return this.http.get<Parentesco[]>(this.apiUrl); }
  getById(parId: number): Observable<Parentesco> { return this.http.get<Parentesco>(`${this.apiUrl}/${parId}`); }
  create(item: Parentesco): Observable<Parentesco> { return this.http.post<Parentesco>(this.apiUrl, item); }
  update(parId: number, item: Parentesco): Observable<Parentesco> { return this.http.put<Parentesco>(`${this.apiUrl}/${parId}`, item); }
  delete(parId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${parId}`); }
}