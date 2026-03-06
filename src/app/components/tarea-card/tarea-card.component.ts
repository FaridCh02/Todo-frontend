import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tarea } from '../../services/tarea.service';

@Component({
  selector: 'app-tarea-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarea-card.component.html',
  styleUrl: './tarea-card.component.css'
})
export class TareaCardComponent {

  // Recibe la tarea desde el componente padre (tarea-list)
  @Input() tarea!: Tarea;

  // Avisa al padre cuando se completa o elimina
  @Output() completar = new EventEmitter<number>();
  @Output() eliminar  = new EventEmitter<number>();

  // Se ejecuta al hacer clic en el botón completar
  onCompletar(): void {
    if (this.tarea.id && !this.tarea.completada) {
      this.completar.emit(this.tarea.id);
    }
  }

  // Se ejecuta al hacer clic en el botón eliminar
  onEliminar(): void {
    if (this.tarea.id) {
      this.eliminar.emit(this.tarea.id);
    }
  }

  // Devuelve la fecha formateada
  formatFecha(fecha: string | undefined): string {
    if (!fecha) return '';
    const d = new Date(fecha);
    return d.toLocaleDateString('es-PE', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  }
}