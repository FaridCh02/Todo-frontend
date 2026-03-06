import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TareaService, Tarea } from '../../services/tarea.service';
import { TareaFormComponent } from '../tarea-form/tarea-form.component';
import { TareaCardComponent } from '../tarea-card/tarea-card.component';

@Component({
  selector: 'app-tarea-list',
  standalone: true,
  imports: [CommonModule, FormsModule, TareaFormComponent, TareaCardComponent],
  templateUrl: './tarea-list.component.html',
  styleUrl: './tarea-list.component.css'
})
export class TareaListComponent implements OnInit {

  todasLasTareas: Tarea[] = [];   // Lista completa del servidor
  tareasFiltradas: Tarea[] = [];  // Lista que se muestra en pantalla
  filtroActual: string = 'todas';
  textoBusqueda: string = '';
  cargando: boolean = true;

  constructor(private tareaService: TareaService) {}

  // Se ejecuta al iniciar el componente
  ngOnInit(): void {
    this.cargarTareas();
  }

  // Getters para las estadísticas del header
  get totalTareas():      number { return this.todasLasTareas.length; }
  get tareasPendientes(): number { return this.todasLasTareas.filter(t => !t.completada).length; }
  get tareasCompletadas():number { return this.todasLasTareas.filter(t =>  t.completada).length; }

  // Carga todas las tareas desde el backend
  cargarTareas(): void {
    this.cargando = true;
    this.tareaService.obtenerTodas().subscribe({
      next: (tareas) => {
        this.todasLasTareas = tareas;
        this.aplicarFiltro();
        this.cargando = false;
      },
      error: () => {
        alert('No se pudo conectar con el servidor. Verifica que Spring Boot esté corriendo.');
        this.cargando = false;
      }
    });
  }

  // Cambia el filtro activo
  filtrar(tipo: string): void {
    this.filtroActual = tipo;
    this.aplicarFiltro();
  }

  // Aplica el filtro y la búsqueda sobre la lista completa
  aplicarFiltro(): void {
    let lista = [...this.todasLasTareas];

    // Filtrar por estado o prioridad
    if (this.filtroActual === 'pendientes') {
      lista = lista.filter(t => !t.completada);
    } else if (this.filtroActual === 'completadas') {
      lista = lista.filter(t => t.completada);
    } else if (['ALTA', 'MEDIA', 'BAJA'].includes(this.filtroActual)) {
      lista = lista.filter(t => t.prioridad === this.filtroActual);
    }

    // Filtrar por texto de búsqueda
    if (this.textoBusqueda.trim()) {
      const texto = this.textoBusqueda.toLowerCase();
      lista = lista.filter(t =>
        t.titulo.toLowerCase().includes(texto) ||
        (t.descripcion && t.descripcion.toLowerCase().includes(texto))
      );
    }

    this.tareasFiltradas = lista;
  }

  // Se ejecuta cuando tarea-form avisa que se creó una tarea
  onTareaCreada(): void {
    this.cargarTareas();
  }

  // Se ejecuta cuando tarea-card avisa que se completó una tarea
  onCompletar(id: number): void {
    this.tareaService.completarTarea(id).subscribe({
      next: () => this.cargarTareas(),
      error: () => alert('Error al completar la tarea')
    });
  }

  // Se ejecuta cuando tarea-card avisa que se eliminó una tarea
  onEliminar(id: number): void {
    this.tareaService.eliminarTarea(id).subscribe({
      next: () => this.cargarTareas(),
      error: () => alert('Error al eliminar la tarea')
    });
  }
}