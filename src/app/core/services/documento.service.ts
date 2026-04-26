import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Documento } from '../../shared/models/documento.model';
import { environment } from '../../../environments/environment';
@Injectable({ providedIn: 'root' })
export class DocumentoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/documentos`;
  getAll(): Observable<Documento[]> { return this.http.get<Documento[]>(this.apiUrl); }
  getById(docId: number): Observable<Documento> { return this.http.get<Documento>(`${this.apiUrl}/${docId}`); }
  create(item: Documento): Observable<Documento> { return this.http.post<Documento>(this.apiUrl, item); }
  update(docId: number, item: Documento): Observable<Documento> { return this.http.put<Documento>(`${this.apiUrl}/${docId}`, item); }
  delete(docId: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${docId}`); }
}