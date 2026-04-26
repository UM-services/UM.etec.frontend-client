import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { AluLeg } from '../models/aluleg.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AluLegService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/alulegs`;

  // State using signals
  alulegs = signal<AluLeg[]>([]);
  loading = signal<boolean>(false);

  loadAll(): void {
    this.loading.set(true);
    this.http.get<AluLeg[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.alulegs.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  getById(perID: number, docID: number, facID: number, geoID: number): Observable<AluLeg> {
    return this.http.get<AluLeg>(`${this.apiUrl}/${perID}/${docID}/${facID}/${geoID}`);
  }

  getByPersona(perID: number, docID: number): Observable<AluLeg[]> {
    return this.http.get<AluLeg[]>(`${this.apiUrl}/persona/${perID}/${docID}`);
  }

  create(aluLeg: AluLeg): Observable<AluLeg> {
    return this.http.post<AluLeg>(this.apiUrl, aluLeg).pipe(
      tap(() => this.loadAll())
    );
  }

  update(perID: number, docID: number, facID: number, geoID: number, aluLeg: AluLeg): Observable<AluLeg> {
    return this.http.put<AluLeg>(`${this.apiUrl}/${perID}/${docID}/${facID}/${geoID}`, aluLeg).pipe(
      tap(() => this.loadAll())
    );
  }

  delete(perID: number, docID: number, facID: number, geoID: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${perID}/${docID}/${facID}/${geoID}`).pipe(
      tap(() => this.loadAll())
    );
  }

  changeCarrera(perID: number, docID: number, facID: number, geoID: number, plaID: number, carID: number): Observable<AluLeg> {
    return this.http.put<AluLeg>(`${this.apiUrl}/${perID}/${docID}/${facID}/${geoID}/carrera?plaID=${plaID}&carID=${carID}`, {}).pipe(
      tap(() => this.loadAll())
    );
  }

  toIntercambio(perID: number, docID: number, facID: number, geoID: number): Observable<AluLeg> {
    return this.http.put<AluLeg>(`${this.apiUrl}/${perID}/${docID}/${facID}/${geoID}/intercambio`, {}).pipe(
      tap(() => this.loadAll())
    );
  }

  resetClave(perID: number, docID: number, facID: number, geoID: number): Observable<AluLeg> {
    return this.http.put<AluLeg>(`${this.apiUrl}/${perID}/${docID}/${facID}/${geoID}/reset-clave`, {}).pipe(
      tap(() => this.loadAll())
    );
  }
}

