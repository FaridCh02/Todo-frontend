import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TareaService, Tarea } from '../../services/tarea.service';

@Component({
  selector: 'app-tarea-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tarea-form.component.html',
  styleUrl: './tarea-form.component.css'
})
export class TareaFormComponent {

  // Cuando se crea una tarea, avisa al componente padre (tarea-list)
  @Output() tareaCreada = new EventEmitter<void>();

  // Datos del formulario
  titulo: string = '';
  descripcion: string = '';
  prioridad: 'ALTA' | 'MEDIA' | 'BAJA' = 'MEDIA';

  constructor(private tareaService: TareaService) {}

  // Se ejecuta al hacer clic en "Agregar tarea"
  crearTarea(): void {
    // Validar que el título no esté vacío
    if (!this.titulo.trim()) {
      alert('El título no puede estar vacío');
      return;
    }

    const nuevaTarea: Tarea = {
      titulo: this.titulo.trim(),
      descripcion: this.descripcion.trim(),
      prioridad: this.prioridad
    };

    this.tareaService.crearTarea(nuevaTarea).subscribe({
      next: () => {
        // Limpiar formulario
        this.titulo = '';
        this.descripcion = '';
        this.prioridad = 'MEDIA';
        // Avisar al padre que recargue la lista
        this.tareaCreada.emit();
      },
      error: () => alert('Error al crear la tarea')
    });
  }
}