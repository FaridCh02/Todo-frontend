import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaz que define la estructura de una Tarea
export interface Tarea {
  id?: number;
  titulo: string;
  descripcion?: string;
  completada?: boolean;
  prioridad: 'ALTA' | 'MEDIA' | 'BAJA';
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TareaService {

  // URL base de la API de Spring Boot
  private apiUrl = 'http://localhost:8080/api/tareas';

  constructor(private http: HttpClient) {}

  // Obtener todas las tareas
  obtenerTodas(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.apiUrl);
  }

  // Crear nueva tarea
  crearTarea(tarea: Tarea): Observable<Tarea> {
    return this.http.post<Tarea>(this.apiUrl, tarea);
  }

  // Marcar tarea como completada
  completarTarea(id: number): Observable<Tarea> {
    return this.http.patch<Tarea>(`${this.apiUrl}/${id}/completar`, {});
  }

  // Eliminar tarea
  eliminarTarea(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  // Filtrar por estado
  filtrarPorEstado(completada: boolean): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(`${this.apiUrl}/estado`, {
      params: new HttpParams().set('completada', completada)
    });
  }

  // Filtrar por prioridad
  filtrarPorPrioridad(nivel: string): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(`${this.apiUrl}/prioridad`, {
      params: new HttpParams().set('nivel', nivel)
    });
  }

  // Buscar por título
  buscarPorTitulo(titulo: string): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(`${this.apiUrl}/buscar`, {
      params: new HttpParams().set('titulo', titulo)
    });
  }
}