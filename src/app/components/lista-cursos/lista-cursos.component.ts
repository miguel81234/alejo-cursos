import { Component, OnInit } from '@angular/core';
import { Curso, CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-lista-cursos',
  templateUrl: './lista-cursos.component.html',
  styleUrls: ['./lista-cursos.component.css']
})
export class ListaCursosComponent implements OnInit {
  cursos: Curso[] = [];

  constructor(private cursoService: CursoService) {}

  ngOnInit(): void {
    this.cursoService.cursos$.subscribe(cursos => {
      this.cursos = cursos;
    });
  }

  cambiarEstado(id: number): void {
    this.cursoService.cambiarEstadoCurso(id);
  }

  eliminar(id: number): void {
    if (confirm('Estás seguro que quieres eliminar este curso?')) {
      this.cursoService.eliminarCurso(id);
    }
  }

  obtenerTextoBoton(curso: Curso): string {
    return curso.estado === 'Activo' ? 'Desactivar' : 'Activar';
  }

  obtenerClaseEstado(estado: string): string {
    return estado === 'Activo' ? 'estado-activo' : 'estado-inactivo';
  }

  obtenerClaseNivel(nivel: string): string {
    return `nivel-${nivel.toLowerCase()}`;
  }
}