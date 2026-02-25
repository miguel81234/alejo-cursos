import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-registro-cursos',
  templateUrl: './registro-cursos.component.html',
  styleUrls: ['./registro-cursos.component.css']
})
export class RegistroCursosComponent {
  nombre: string = '';
  duracion: number | null = null;
  nivel: string = 'Básico';

  constructor(private cursoService: CursoService) {}

  agregarCurso(): void {
    if (!this.nombre.trim() || !this.duracion || this.duracion <= 0) {
      alert('Por favor completa todos los campos correctamente');
      return;
    }

    this.cursoService.agregarCurso(this.nombre, this.duracion, this.nivel);

    this.nombre = '';
    this.duracion = null;
    this.nivel = 'Básico';
  }
}