import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Plan } from '../../shared/models/plan.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PlanService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/api/plans`;
  
  getAll(): Observable<Plan[]> {
    return this.http.get<Plan[]>(this.apiUrl);
  }
}
