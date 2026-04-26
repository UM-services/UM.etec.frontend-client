import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carrera } from '../../shared/models/carrera.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CarreraService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/carreras`;
  
  getAll(): Observable<Carrera[]> {
    return this.http.get<Carrera[]>(this.apiUrl);
  }
}
