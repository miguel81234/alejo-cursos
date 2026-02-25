import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Curso {
  id: number;
  nombre: string;
  duracion: number;
  nivel: 'Básico' | 'Intermedio' | 'Avanzado';
  estado: 'Activo' | 'Inactivo';
}

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  private cursos = new BehaviorSubject<Curso[]>([]);
  public cursos$ = this.cursos.asObservable();
  private proximoId = 1;

  constructor() {}

  agregarCurso(nombre: string, duracion: number, nivel: string): void {
    const cursosActuales = this.cursos.value;
    
    const nuevoCurso: Curso = {
      id: this.proximoId++,
      nombre: nombre,
      duracion: duracion,
      nivel: nivel as 'Básico' | 'Intermedio' | 'Avanzado',
      estado: 'Activo'
    };
    
    const cursosActualizados: Curso[] = [...cursosActuales, nuevoCurso];
    this.cursos.next(cursosActualizados);
  }

  cambiarEstadoCurso(id: number): void {
    const cursosActuales = this.cursos.value;
    
    const cursosActualizados: Curso[] = cursosActuales.map(curso => {
      if (curso.id === id) {
        return {
          ...curso,
          estado: curso.estado === 'Activo' ? 'Inactivo' : 'Activo'
        };
      }
      return curso;
    });
    
    this.cursos.next(cursosActualizados);
  }

  eliminarCurso(id: number): void {
    const cursosActuales = this.cursos.value;
    const cursosActualizados: Curso[] = cursosActuales.filter(curso => curso.id !== id);
    this.cursos.next(cursosActualizados);
  }

  obtenerCursos(): Curso[] {
    return this.cursos.value;
  }
}