import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Lectivo } from '../../shared/models/lectivo.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LectivoService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/lectivos`;
  
  getAll(): Observable<Lectivo[]> {
    return this.http.get<Lectivo[]>(this.apiUrl);
  }
}
