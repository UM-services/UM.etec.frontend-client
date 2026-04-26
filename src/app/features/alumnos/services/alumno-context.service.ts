import { Injectable, signal } from '@angular/core';
import { Persona } from '../../../shared/models/persona.model';
import { AluLeg } from '../models/aluleg.model';

@Injectable({
  providedIn: 'root'
})
export class AlumnoContextService {
  persona = signal<Persona | null>(null);
  legajo = signal<AluLeg | null>(null);

  setContext(persona: Persona | null, legajo: AluLeg | null) {
    this.persona.set(persona);
    this.legajo.set(legajo);
  }

  updateLegajo(legajo: AluLeg | null) {
    this.legajo.set(legajo);
  }

  clearContext() {
    this.persona.set(null);
    this.legajo.set(null);
  }
}
