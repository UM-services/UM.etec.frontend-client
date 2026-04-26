import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Geografica } from '../../shared/models/geografica.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GeograficaService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/geograficas`;
  
  getAll(): Observable<Geografica[]> {
    return this.http.get<Geografica[]>(this.apiUrl);
  }
}
